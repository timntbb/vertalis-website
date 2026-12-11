"""Notify IndexNow only about changed canonical URLs on the live site."""
import argparse
import json
import re
import time
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

SITE = "https://vertalislegal.com"
HOST = "vertalislegal.com"
KEY = "0a3e0e62dc2deba6bd8873ba6aa3a804"
STATE = Path(".indexnow-state/pages.json")
MANIFEST = SITE + "/indexnow-manifest.json"
ENDPOINT = "https://api.indexnow.org/indexnow"

def get_live(url):
    req = Request(url, headers={"User-Agent": "Vertalis-IndexNow/1.0", "Cache-Control": "no-cache"})
    with urlopen(req, timeout=30) as response:
        if response.geturl() != url or response.status != 200:
            raise RuntimeError("Unexpected response from production: " + url)
        body = response.read(2_000_001)
        if len(body) > 2_000_000:
            raise RuntimeError("Unexpectedly large production response")
        return body

def validate_pages(pages, allow_empty=False):
    if not isinstance(pages, dict) or (not pages and not allow_empty) or len(pages) > 10000:
        raise ValueError("Invalid page manifest")
    for url, digest in pages.items():
        if not isinstance(url, str) or not isinstance(digest, str):
            raise ValueError("Invalid page entry")
        parts = urlsplit(url)
        if (parts.scheme != "https" or parts.netloc != HOST or parts.query or parts.fragment
                or not re.fullmatch(r"/(?:[a-z0-9-]+(?:/[a-z0-9-]+)*)?", parts.path)
                or parts.path == "/api" or parts.path.startswith("/api/")
                or parts.path in ("/connect", "/about-test")
                or not re.fullmatch(r"[a-f0-9]{64}", digest)):
            raise ValueError("Invalid canonical URL or digest: " + url)
    return pages

def changed_urls(previous, current):
    return sorted(url for url in previous.keys() | current.keys() if previous.get(url) != current.get(url))

def submit(urls):
    data = json.dumps({"host": HOST, "key": KEY, "keyLocation": SITE + "/" + KEY + ".txt",
                       "urlList": urls}).encode()
    for attempt in range(3):
        try:
            req = Request(ENDPOINT, data=data, headers={"Content-Type": "application/json",
                                                       "User-Agent": "Vertalis-IndexNow/1.0"})
            with urlopen(req, timeout=30) as response:
                if response.status not in (200, 202):
                    raise RuntimeError("Unexpected IndexNow response: " + str(response.status))
                print("IndexNow HTTP " + str(response.status) +
                      (" (ownership validation pending)" if response.status == 202 else " (accepted)"))
                return
        except HTTPError as exc:
            if exc.code not in (429, 500, 502, 503, 504) or attempt == 2:
                raise RuntimeError("IndexNow HTTP " + str(exc.code)) from exc
            delay = exc.headers.get("Retry-After", "")
            if delay and (not delay.isdigit() or int(delay) > 60):
                raise RuntimeError("IndexNow requested a later retry; daily fallback will retry") from exc
            time.sleep(max(2 ** (attempt + 1), int(delay or "0")))
        except (URLError, TimeoutError):
            if attempt == 2:
                raise
            time.sleep(2 ** (attempt + 1))

def self_test():
    a = SITE + "/insights/first"
    b = SITE + "/insights/second"
    c = SITE + "/insights/third"
    old = {a: "a"*64, b: "b"*64}
    new = {a: "a"*64, c: "c"*64}
    assert changed_urls(old, new) == [b, c]
    assert changed_urls(new, new) == []
    assert changed_urls({}, new) == [a, c]
    assert changed_urls(new, {a: "d"*64, c: "c"*64}) == [a]
    validate_pages(new)
    for bad in ("https://evil.example/first", SITE + "/insights/first.md", SITE + "/api/contact"):
        try:
            validate_pages({bad: "a"*64})
        except ValueError:
            pass
        else:
            raise AssertionError("Accepted invalid URL " + bad)
    print("IndexNow change-detection self-tests passed")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        self_test()
        return
    if get_live(SITE + "/" + KEY + ".txt").decode().strip() != KEY:
        raise RuntimeError("Production verification key is not yet available")
    manifest = json.loads(get_live(MANIFEST))
    if manifest.get("version") != 1:
        raise ValueError("Unsupported manifest version")
    current = validate_pages(manifest["pages"])
    previous = validate_pages(json.loads(STATE.read_text()), allow_empty=True) if STATE.exists() else {}
    urls = changed_urls(previous, current)
    print(f"Production pages: {len(current)}; previously tracked: {len(previous)}; changed: {len(urls)}")
    for url in urls:
        print(url)
    if args.dry_run:
        print("Dry run: no URLs submitted and state not changed")
        return
    for start in range(0, len(urls), 10000):
        submit(urls[start:start + 10000])
    if not urls:
        print("No changes: no IndexNow request needed")
    # Persist only after successful submission. Failed runs keep the previous cache.
    STATE.parent.mkdir(parents=True, exist_ok=True)
    temp = STATE.with_suffix(".tmp")
    temp.write_text(json.dumps(current, sort_keys=True) + "\n")
    temp.replace(STATE)

if __name__ == "__main__":
    main()
