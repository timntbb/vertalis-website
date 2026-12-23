#!/usr/bin/env python3
"""Read-only audit of the rendered site. Run after a Next build.

Use --base-url http://localhost:PORT to also verify the built server's GET routes.
This script never submits a form, calls a provider, or changes deployment settings.
"""
import argparse
import concurrent.futures
import json
import re
from collections import Counter, deque
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import unquote, urljoin, urlsplit
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://vertalislegal.com"


class Document(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.tags = []
        self.labels = {"title": [], "h1": []}
        self.capture = None
        self.buffer = []
        self.in_main = False
        self.main_links = set()
        self.feed(source)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        self.tags.append((tag, attrs))
        if tag == "main":
            self.in_main = True
        if self.in_main and tag == "a" and attrs.get("href") and "nofollow" not in (attrs.get("rel") or "").lower().split():
            self.main_links.add(attrs["href"])
        if tag in self.labels:
            self.capture = tag
            self.buffer = []

    def handle_data(self, data):
        if self.capture:
            self.buffer.append(data)

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_main = False
        if tag == self.capture:
            self.labels[tag].append(re.sub(r"\s+", " ", "".join(self.buffer)).strip())
            self.capture = None


def response_info(route, expected, response):
    return {"path": route, "redirected": urlsplit(response.url).path != route, "status": response.status, "expected": expected,
            "link": ", ".join(response.headers.get_all("Link", [])),
            "content_type": response.headers.get_content_type(),
            "x_robots_tag": response.headers.get("X-Robots-Tag", "")}


def http_check(base, route, expected):
    try:
        with urlopen(base.rstrip("/") + route, timeout=30) as response:
            return response_info(route, expected, response)
    except HTTPError as error:
        return {"path": route, "status": error.code, "expected": expected,
                "x_robots_tag": error.headers.get("X-Robots-Tag", "")}
    except Exception as error:
        return {"path": route, "status": 0, "expected": expected, "error": type(error).__name__}


def link_metrics(graph, contextual, distance):
    """Count unique referring pages. Self links and site navigation do not inflate main counts."""
    inbound = {path: set() for path in graph}
    editorial = {path: set() for path in graph}
    for source, targets in graph.items():
        for target in targets - {source}:
            inbound[target].add(source)
            if target in contextual[source]:
                editorial[target].add(source)
    metrics = {}
    for path in graph:
        flags = []
        depth = distance.get(path)
        services = sorted(t for t in contextual[path] if t.startswith("/services/") and t != path)
        if path != "/" and not inbound[path]:
            flags.append("orphan")
        if depth is None:
            flags.append("unreachable")
        elif depth > 3:
            flags.append("deeper_than_three_clicks")
        if path != "/" and len(editorial[path]) < 2:
            flags.append("few_main_sources")
        if path.startswith(("/faq/", "/glossary/", "/insights/")) and not services:
            flags.append("review_service_link")
        metrics[path] = dict(inbound_count=len(inbound[path]), main_sources=sorted(editorial[path]),
                             main_services=services, review=flags)
    return metrics


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url", help="Optional running built server to GET, without credentials")
    parser.add_argument("--output", default="docs/renovation/final-audit.json")
    args = parser.parse_args()
    build = ROOT / ".next/server/app"
    urls = re.findall(r"<loc>(.*?)</loc>", (build / "sitemap.xml.body").read_text())
    routes = [(urlsplit(url).path, True) for url in urls] + [("/connect", False), ("/_not-found", False)]
    if not urls or len(set(urls)) != len(urls) or ORIGIN + "/" not in urls or any(
            u != ORIGIN + urlsplit(u).path or not u.startswith(ORIGIN + "/") for u in urls):
        raise ValueError("Expected unique canonical production URLs including the homepage")
    parsed = {}
    results = []
    issues = []
    for route, in_sitemap in routes:
        filename = "index" if route == "/" else route.lstrip("/")
        source = (build / (filename + ".html")).read_text()
        doc = Document(source)
        parsed[route] = doc
        tags = doc.tags
        ids = [a["id"] for _, a in tags if "id" in a]
        titles = doc.labels["title"]
        descriptions = [a.get("content", "") for t, a in tags if t == "meta" and a.get("name") == "description"]
        canonicals = [a.get("href") for t, a in tags if t == "link" and a.get("rel") == "canonical"]
        robots = [a.get("content", "") for t, a in tags if t == "meta" and a.get("name") == "robots"]
        checks = {
            "h1_count": len(doc.labels["h1"]),
            "main_count": sum(t == "main" for t, _ in tags),
            "site_header_count": sum(t == "header" and "site-header" in a.get("class", "").split() for t, a in tags),
            "footer_count": sum(t == "footer" for t, _ in tags),
            "skip_link_count": sum(t == "a" and a.get("href") == "#main-content" for t, a in tags),
        }
        for name, value in checks.items():
            if value != 1:
                issues.append({"path": route, "check": name, "actual": value})
        if "main-content" not in ids:
            issues.append({"path": route, "check": "missing_skip_target"})
        if len(titles) != 1 or not titles[0]:
            issues.append({"path": route, "check": "title"})
        if len(descriptions) != 1 or not descriptions[0]:
            issues.append({"path": route, "check": "description"})
        if in_sitemap and canonicals != [ORIGIN + route]:
            # The root canonical may omit the trailing slash.
            if not (route == "/" and canonicals in ([ORIGIN], [ORIGIN + "/"])):
                issues.append({"path": route, "check": "canonical", "actual": canonicals})
        for value, count in Counter(ids).items():
            if count > 1:
                issues.append({"path": route, "check": "duplicate_id", "id": value})
        for tag, attrs in tags:
            if tag == "img" and "alt" not in attrs:
                issues.append({"path": route, "check": "missing_image_alt", "src": attrs.get("src")})
            if tag == "iframe" and not attrs.get("title"):
                issues.append({"path": route, "check": "missing_iframe_title"})
        schemas = re.findall(r'<script type="application/ld\+json">(.*?)</script>', source, re.S)
        for schema in schemas:
            try:
                json.loads(schema)
            except ValueError:
                issues.append({"path": route, "check": "invalid_json_ld"})
        results.append({"path": route, "sitemap": in_sitemap, "bytes": len(source.encode()),
                        "title": titles, "h1": doc.labels["h1"], "canonical": canonicals,
                        "robots": robots, "schema_count": len(schemas), **checks})

    # Resolve links against actual rendered routes/public files, including fragments on other pages.
    graph = {route: set() for route, public in routes if public}
    contextual = {route: set() for route in graph}
    for route, doc in parsed.items():
        for tag, attrs in doc.tags:
            if tag != "a" or not attrs.get("href"):
                continue
            href = attrs["href"]
            target = urlsplit(urljoin(ORIGIN + route, href))
            if target.netloc not in ("vertalislegal.com", "www.vertalislegal.com"):
                continue
            path = unquote(target.path).rstrip("/") or "/"
            if path in graph and route in graph and "nofollow" not in (attrs.get("rel") or "").lower().split():
                graph[route].add(path)
                if href in doc.main_links and path != route:
                    contextual[route].add(path)
            if path in parsed:
                if target.fragment and unquote(target.fragment) not in {a.get("id") for _, a in parsed[path].tags}:
                    issues.append({"path": route, "check": "missing_link_fragment", "href": href})
            elif not (ROOT / "public" / path.lstrip("/")).is_file():
                issues.append({"path": route, "check": "unknown_internal_target", "href": href})
    # Start at the home page and follow real anchors, without JS or sitemap shortcuts.
    distance = {"/": 0}
    queue = deque(["/"])
    while queue:
        current = queue.popleft()
        for linked in graph[current]:
            if linked not in distance:
                distance[linked] = distance[current] + 1
                queue.append(linked)
    for path in sorted(graph.keys() - distance.keys()):
        issues.append({"path": path, "check": "unreachable_from_home"})
    metrics = link_metrics(graph, contextual, distance)
    for page in results:
        if page["sitemap"]:
            page.update(metrics[page["path"]])
        page["link_depth"] = distance.get(page["path"])
    for key in ("title", "description"):
        values = []
        for route, in_sitemap in routes:
            if not in_sitemap:
                continue
            doc = parsed[route]
            value = doc.labels["title"][0] if key == "title" else next(a.get("content", "") for t, a in doc.tags if t == "meta" and a.get("name") == "description")
            values.append(value)
        for value, count in Counter(values).items():
            if count > 1:
                issues.append({"check": "duplicate_" + key, "value": value, "count": count})

    http_results = []
    if args.base_url:
        checks = [(r, 200) for r, _ in routes if r != "/_not-found"] + [("/renovation-qa-missing-page", 404)]
        alternates = {path: ("/index.md" if path == "/" else path + ".md") for path in graph}
        sources = {value: path for path, value in alternates.items()}
        checks.extend((path, 200) for path in [*sources, "/llms.txt", "/llms-full.txt", "/indexnow-manifest.json",
                                               "/robots.txt", "/sitemap.xml"])
        with concurrent.futures.ThreadPoolExecutor(max_workers=6) as executor:
            http_results = list(executor.map(lambda item: http_check(args.base_url, *item), checks))
        for result in http_results:
            path = result["path"]
            if args.base_url.rstrip("/") == ORIGIN and path in graph:
                if re.search(r"\b(noindex|none)\b", result.get("x_robots_tag", ""), re.I):
                    issues.append({"path": path, "check": "production_noindex"})
                if result.get("redirected"):
                    issues.append({"path": path, "check": "production_redirect"})
            if path in sources:
                target = f'<{ORIGIN}{sources[path]}>; rel="canonical"'
                if target not in result.get("link", "") or result.get("content_type") != "text/markdown":
                    issues.append({"path": path, "check": "markdown_source_or_type", "expected": target})
            if path in alternates:
                target = f'<{alternates[path]}>; rel="alternate"; type="text/markdown"'
                if target not in result.get("link", ""):
                    issues.append({"path": path, "check": "alternate_missing", "expected": target})
            if result["status"] != result["expected"]:
                issues.append({"path": result["path"], "check": "http_status", "actual": result["status"], "expected": result["expected"]})

    report = {"summary": {"review_counts": dict(Counter(flag for m in metrics.values() for flag in m["review"])),
                           "sitemap_pages": len(urls), "max_link_depth": max(distance.values()), "rendered_pages_checked": len(results),
                           "http_routes_checked": len(http_results), "issue_count": len(issues)},
              "scope": "Built HTML, internal page/file links, fragment targets, metadata uniqueness, landmarks, basic text alternatives and optional local-server GET status. This is not a full browser accessibility or mobile-device audit.",
              "pages": results, "http": http_results, "issues": issues}
    output = ROOT / args.output
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps(report["summary"]))
    for page in results:
        if page["path"].startswith("/services/") and page["sitemap"]:
            print("Service discovery", page["path"], "depth", page["link_depth"],
                  "inbound", page["inbound_count"], "main", len(page["main_sources"]))
    for issue in issues[:30]:
        print(json.dumps(issue))
    raise SystemExit(1 if issues else 0)


if __name__ == "__main__":
    main()
