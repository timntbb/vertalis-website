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
const directoryUrl = site + "/services/flat-fee-projects";
const feeServices = new Set();
const projectIds = new Set();
const serviceIds = new Set(urls.filter(url => url !== directoryUrl && url.startsWith(site + "/services/")).map(url => url + "#service"));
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
  // Check all sitemap pages, including templates with several JSON-LD blocks.
  const ids = new Set();
  const entities = schemas.flatMap(block => {
    assert.equal(block["@context"], "https://schema.org", url);
    if (!("@graph" in block)) return [block];
    assert.ok(Array.isArray(block["@graph"]) && block["@graph"].length, url);
    return block["@graph"];
  });
  for (const node of entities) {
    assert.ok(node["@type"], url);
    if (node["@id"]) {
      assert.ok(!ids.has(node["@id"]), `${url}: duplicate ${node["@id"]}`);
      ids.add(node["@id"]);
    }
    if (node["@type"] === "BreadcrumbList") {
      assert.ok(node.itemListElement.length >= 2, url);
      node.itemListElement.forEach((crumb, index) => {
        assert.equal(crumb.position, index + 1, url);
        assert.ok(crumb.name.trim(), url);
        assert.equal(new URL(crumb.item).origin, site, url);
      });
      assert.equal(node.itemListElement.at(-1).item, url, url);
    }
    if (node["@id"] === site + "/#organization") {
      assert.ok(node["@type"].includes("LegalService"), url);
      assert.match(node.telephone, /^\+1\d{10}$/, url);
      assert.equal(node.contactPoint.telephone, node.telephone, url);
      assert.equal(node.contactPoint.email, node.email, url);
      assert.ok(urls.includes(node.contactPoint.url), url);
      assert.ok(read("server/app/connect.html").includes("tel:" + node.telephone), url);
      assert.equal(new URL(node.image).origin, site, url);
      assert.ok(readFileSync(new URL("../public" + new URL(node.image).pathname, import.meta.url)).length, url);
    }
  }
  if (path.startsWith("/glossary/")) {
    const term = entities.find(node => node["@type"] === "DefinedTerm");
    const page = entities.find(node => node["@type"] === "WebPage");
    assert.equal(term?.["@id"], url + "#term", url);
    assert.equal(page?.mainEntity?.["@id"], term["@id"], url);
    assert.ok(ids.has(page.breadcrumb["@id"]), url);
  }
  if (path === "/faq" || path.startsWith("/faq/")) {
    assert.equal(schemas.filter(node => node["@type"] === "BreadcrumbList").length, 1, url);
  }
  const byType = type => schemas.find(item => item["@type"] === type);
  if (path === "/") {
    assert.ok(ids.has(site + "/#organization"), url);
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
    const imageRoot = "/article-images/" + path.slice("/insights/".length) + "/";
    const sizes = [["16x9", 675], ["4x3", 900], ["1x1", 1200]];
    assert.equal(article.image.length, sizes.length, url);
    for (const [ratio, height] of sizes) {
      const route = imageRoot + ratio + ".png";
      assert.ok(article.image.includes(site + route), url);
      const png = readFileSync(new URL("../.next/server/app" + route + ".body", import.meta.url));
      assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", route);
      assert.equal(png.readUInt32BE(16), 1200, route);
      assert.equal(png.readUInt32BE(20), height, route);
    }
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
    const organization = schemas.find(item => item["@id"] === site + "/#organization")
      ?? (url === directoryUrl ? byType("CollectionPage").publisher : byType("Service").provider);
    assert.equal(organization?.["@id"], site + "/#organization", url);
    assert.equal(organization?.name, "Vertalis Legal Counsel, PLLC", url);
    assert.equal(organization?.url, "https://vertalislegal.com", url);
    if (url === directoryUrl) {
      const page = byType("CollectionPage");
      assert.equal(page["@id"], url);
      assert.equal(page.publisher["@id"], organization["@id"]);
      assert.equal(page.isPartOf["@id"], site + "/#website");
      const list = page.mainEntity;
      assert.equal(list.numberOfItems, list.itemListElement.length);
      for (const { item, position } of list.itemListElement) {
        assert.equal(position, projectIds.size + 1);
        assert.equal(item["@id"], item.url + "#service");
        assert.equal(item.provider["@id"], organization["@id"]);
        assert.ok(serviceIds.has(item["@id"]) && !projectIds.has(item["@id"]), item.url);
        assert.ok(html.includes('href="' + new URL(item.url).pathname + '"'), item.url);
        projectIds.add(item["@id"]);
        listedServices.add(item["@id"]);
      }
      continue;
    }
    const service = byType("Service");
    assert.equal(service?.provider["@id"], organization["@id"], url);
    assert.equal(service?.["@id"], `${url}#service`, url);
    assert.equal(service.mainEntityOfPage, url);
    if (service.offers) {
      feeServices.add(service["@id"]);
      const offers = [service.offers].flat();
      assert.ok(offers.length > 0);
      assert.equal(new Set(offers.map(o => o["@id"])).size, offers.length);
      for (const offer of offers) {
        assert.ok(offer["@id"].startsWith(url + "#offer"));
        assert.equal(offer.itemOffered["@id"], service["@id"]);
        assert.equal(offer.seller["@id"], organization["@id"]);
        const price = offer.priceSpecification ?? offer;
        assert.equal(price.priceCurrency, "USD");
        assert.ok((price.minPrice ?? price.price) > 0);
      }
    }
    if (Array.isArray(service.isRelatedTo)) {
      for (const child of service.isRelatedTo) {
        assert.ok(child.url.startsWith(url + "/") && child["@id"] === child.url + "#service");
        listedServices.add(child["@id"]);
      }
    } else if (path.split("/").length === 3 && service.offers) {
      assert.equal(service.isRelatedTo["@id"], site + "/services/contracts-transactions#service");
    } else {
      assert.equal(service.isRelatedTo["@id"], url.slice(0, url.lastIndexOf("/")) + "#service");
    }
    services++;
  }
}
assert.ok(projectIds.size >= 5);
assert.deepEqual(projectIds, feeServices);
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
  const agreement = path.endsWith("/operating-agreements");
  const review = /\/(contract-drafting-review|commercial-leases)$/.test(path);
  const rendered = read("server/app"+path+".html");
  const description = rendered.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(description, path);
  assert.ok(directory.includes(review ? description : item.seoDescription), path);
  if (review) {
    const expected = path.endsWith("/commercial-leases") ? [1500,1900,3500] : [750,1250,2500];
    const source = [...rendered.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .map(m=>JSON.parse(m[1])).find(node=>node["@type"]==="Service");
    assert.deepEqual(source.offers.map(o=>o.priceSpecification.minPrice),expected,path);
    for (const offer of source.offers) {
      const id = new URL(offer.url).hash.slice(1);
      assert.ok(id && rendered.includes('id="'+id+'"'),offer.url);
      const label = "$"+offer.priceSpecification.minPrice.toLocaleString("en-US")+"+";
      assert.ok(exported.includes(label),path+" missing "+label);
    }
  }
  if (agreement) {
    for (const price of ["$500", "$1,200", "$1,800+"]) assert.ok(exported.includes(price), price);
  } else assert.ok(exported.includes(item.question), path);
  assert.ok(item.questions.length >= 4, path);
  const questions = agreement ? item.questions.filter(({question}) =>
    question.startsWith("What if") || question.startsWith("Is an operating")) : item.questions;
  assert.ok(questions.length >= 2);
  for (const { question, answer } of questions) {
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
