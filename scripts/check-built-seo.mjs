import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL(`../.next/${path}`, import.meta.url), "utf8");
const sitemap = read("server/app/sitemap.xml.body");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const manifest = JSON.parse(read("prerender-manifest.json"));
const isProduction = process.env.VERCEL_ENV === "production";
const routesManifest = JSON.parse(read("routes-manifest.json"));
const previewHeaders = routesManifest.headers.find(rule => rule.source === "/:path*" && rule.headers.some(header => header.key.toLowerCase() === "x-robots-tag"));
const robots = read("server/app/robots.txt.body");
if (isProduction) {
  assert.ok(!previewHeaders, "Production must not inherit preview noindex headers");
  assert.match(robots, /Allow: \/(?:\r?\n|$)/, "Production crawler access must remain enabled");
  assert.match(robots, /Sitemap: https:\/\/vertalislegal.com\/sitemap.xml/);
} else {
  assert.match(previewHeaders?.headers.find(header => header.key.toLowerCase() === "x-robots-tag")?.value ?? "", /\bnoindex\b/, "Every preview response needs a noindex header");
  assert.match(robots, /Disallow: \/(?:\r?\n|$)/, "Preview robots must disallow crawling");
  assert.doesNotMatch(robots, /Sitemap:/, "Preview robots must not advertise a sitemap");
}
const site = "https://vertalislegal.com";
const sitemapDays = new Map([...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(m => [m[1], m[2]]));
const serviceIds = new Set(urls.filter(url => url.startsWith(site + "/services/")).map(url => url + "#service"));
const listedServices = new Set();
if (isProduction) {
  for (const bot of ["*", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"]) {
    assert.ok(robots.replaceAll("\r", "").includes(`User-Agent: ${bot}\nAllow: /\n`), bot);
  }
  assert.doesNotMatch(robots, /^Disallow:\s*\//im);
}
let breadcrumbs = 0;
let services = 0;
for (const url of urls) {
  const path = new URL(url).pathname;
  const html = read(`server/app/${path === "/" ? "index" : path.slice(1)}.html`);
  assert.match(html, /<meta property="og:image" content="https:\/\/vertalislegal.com\/vertalis-shield-preview.png"/, url);
  assert.match(html, /<meta name="twitter:image" content="https:\/\/vertalislegal.com\/vertalis-shield-preview.png"/, url);
  assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1, url);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
  assert.equal(canonical.replace(/\/$/, ""), url.replace(/\/$/, ""), url);
  if (isProduction) {
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/, url);
  } else {
    assert.match(html, /<meta name="robots" content="[^"]*noindex/, `${url}: preview noindex`);
    assert.doesNotMatch(html, /googletagmanager\.com\/gtag\/js|gtag\('config', 'G-FJRW82VFMM'\)/, `${url}: preview analytics must be disabled`);
  }
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
  assert.equal(html.match(/<meta property="og:url" content="([^"]+)"/)?.[1]?.replace(/\/$/, ""), url.replace(/\/$/, ""), url);
  assert.match(html, /<meta property="og:type" content="(website|article|profile)"/, url);
  const byType = type => schemas.find(item => item["@type"] === type);
  if (path === "/") {
    assert.equal(byType("WebSite").publisher["@id"], site + "/#organization");
    assert.equal(byType("WebSite").url, site + "/");
    assert.ok(!schemas.some(schema => schema.aggregateRating || schema.review), "No self-serving review markup");
  }
  if (path === "/about/tim-nichols") {
    assert.equal(byType("ProfilePage").mainEntity["@id"], site + "/#person-tim-nichols");
    assert.equal(byType("ProfilePage").mainEntity.worksFor["@id"], site + "/#organization");
  }
  if (path === "/services") {
    for (const { item } of byType("CollectionPage").mainEntity.itemListElement) listedServices.add(item["@id"]);
  }
  if (path.startsWith("/insights/")) {
    const article = byType("Article");
    assert.equal(article["@id"], url + "#article", url);
    assert.equal(article.mainEntityOfPage, url);
    assert.equal(article.author.url, site + "/about/tim-nichols");
    assert.equal(article.publisher.name, "Vertalis Legal Counsel, PLLC");
    assert.equal(sitemapDays.get(url), article.dateModified ?? article.datePublished, url);
    for (const day of [article.datePublished, article.dateModified].filter(Boolean)) {
      assert.match(day, /^\d{4}-\d{2}-\d{2}$/, url);
      assert.ok(html.includes(`dateTime="${day}"`) || html.includes(`datetime="${day}"`), url);
    }
  }
  if (path.startsWith("/insights/") || path.startsWith("/glossary/")) {
    assert.match(html, /<nav aria-label="Breadcrumb"/, url);
    assert.equal(schemas.filter(item => item["@type"] === "BreadcrumbList").length, 1, url);
    breadcrumbs++;
  }
  if (path.startsWith("/services/")) {
    const organization = schemas.find(item => item["@id"] === "https://vertalislegal.com/#organization");
    assert.equal(organization?.name, "Vertalis Legal Counsel, PLLC", url);
    assert.equal(organization?.url, "https://vertalislegal.com", url);
    const service = schemas.find(item => item["@type"] === "Service");
    assert.equal(service?.provider["@id"], organization["@id"], url);
    assert.equal(service?.["@id"], `${url}#service`, url);
    assert.equal(service.mainEntityOfPage, url);
    if (Array.isArray(service.isRelatedTo)) {
      for (const child of service.isRelatedTo) {
        assert.ok(child.url.startsWith(url + "/") && child["@id"] === child.url + "#service");
        listedServices.add(child["@id"]);
      }
    } else {
      assert.equal(service.isRelatedTo["@id"], url.slice(0, url.lastIndexOf("/")) + "#service");
    }
    services++;
  }
}
assert.deepEqual(listedServices, serviceIds);
assert.ok(!manifest.routes["/about-test"], "test route must not ship");
const connect = read("server/app/connect.html");
assert.match(connect, /<meta name="robots" content="noindex, nofollow"/);
assert.match(connect, /<link rel="canonical" href="https:\/\/vertalislegal.com\/connect"/);
assert.ok(!urls.some(url => url.endsWith("/connect")), "QR page must stay outside sitemap");
console.log(`SEO checks passed (${isProduction ? "production" : "preview"}): ${urls.length} pages, ${breadcrumbs} article/glossary breadcrumbs, ${services} service entities; crawler policy, analytics isolation, QR exclusion and test-route removal verified.`);

// Check the rendered graph independently of the template's data lookup.
const offerings = JSON.parse(readFileSync(new URL("../app/services/offerings.json", import.meta.url), "utf8"));
const paths = urls.map(url => new URL(url).pathname).filter(path => /^\/services\/[^/]+\/[^/]+$/.test(path));
const publicFile = file => readFileSync(new URL("../public/" + file, import.meta.url), "utf8");
const fingerprints = JSON.parse(publicFile("indexnow-manifest.json")).pages;
const directory = publicFile("llms.txt");
const full = publicFile("llms-full.txt");
assert.deepEqual(Object.keys(fingerprints).sort(), [...urls].sort());
assert.doesNotMatch(full, /Read full reviewShow less|20\d{3,4} min read|\]\([^\n)]+\)\[/);
for (const url of urls) {
  const file = url === site + "/" ? "index.md" : url.slice(site.length + 1) + ".md";
  const content = publicFile(file);
  assert.ok(content.includes("Canonical source: " + url) && directory.includes(`(${site}/${file})`), url);
  assert.ok(full.includes(content.slice(content.indexOf("\n") + 1).trim()), url);
}
const hasLink = (from, to) => assert.ok(read("server/app" + from + ".html").includes('href="' + to + '"'), from + " → " + to);
assert.deepEqual(paths.map(path => path.split("/").pop()).sort(), Object.keys(offerings).sort());
for (const path of paths) {
  const item = offerings[path.split("/").pop()];
  const parent = path.slice(0, path.lastIndexOf("/"));
  const canonical = "https://vertalislegal.com" + path;
  assert.ok(fingerprints[canonical] && directory.includes(canonical + ".md") && full.includes(canonical), path);
  const exported = publicFile(path.slice(1) + ".md");
  assert.ok(exported.includes(item.question) && directory.includes(item.seoDescription), path);
  assert.ok(item.questions.length >= 4, path);
  for (const { question, answer } of item.questions) {
    assert.ok(exported.includes(`### ${question}\n\n${answer}`), `${path} missing FAQ: ${question}`);
  }
  const links = [
    parent, ...item.insights.map(id => "/insights/" + id), ...item.terms.map(id => "/glossary/" + id),
    ...item.related.map(id => paths.find(url => url.endsWith("/" + id))),
  ];
  for (const link of links) {
    assert.ok(link && link !== path, path);
    hasLink(path, link);
    hasLink(link, path);
  }
}
console.log("Verified reciprocal links and exports for " + paths.length + " offerings.");
