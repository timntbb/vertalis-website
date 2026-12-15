import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

function compile(path) {
  return ts.transpileModule(readFileSync(new URL(path, import.meta.url), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText;
}

const helperCode = compile("../lib/insight-dates.ts");
const categoryCode = compile("../app/insights/categories.ts");
const pageCode = compile("../app/insights/[slug]/page.tsx");
const helper = vm.createContext({ exports: {} });
vm.runInContext(helperCode, helper);
const { insightDateToIso, insightDay } = helper.exports;

// Read the actual authored fields without loading article components or third parties.
const posts = [];
for (const path of ["../app/insights/data.tsx", "../app/insights/contractArticles.tsx"]) {
  const source = ts.createSourceFile(path, readFileSync(new URL(path, import.meta.url), "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const fields = Object.fromEntries(node.properties
        .filter(property => ts.isPropertyAssignment(property) && ts.isStringLiteral(property.initializer))
        .map(property => [property.name.getText(source), property.initializer.text]));
      if (fields.slug && fields.title) posts.push({ ...fields, sections: [] });
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

const renderScript = String.raw`
  const fs = require("node:fs");
  const vm = require("node:vm");
  const { helperCode, categoryCode, pageCode, posts } = JSON.parse(fs.readFileSync(0, "utf8"));
  const helper = vm.createContext({ exports: {} });
  vm.runInContext(helperCode, helper);
  const categories = vm.createContext({ exports: {} });
  vm.runInContext(categoryCode, categories);
  const jsx = (type, props) => ({ type, props });
  const imports = {
    "react/jsx-runtime": { jsx, jsxs: jsx, Fragment: "Fragment" },
    "next/link": { __esModule: true, default: "Link" },
    "next/navigation": { notFound() { throw new Error("Unexpected missing article"); } },
    "@/components/Breadcrumbs": { __esModule: true, default: "Breadcrumbs" },
    "@/components/RelatedOfferings": { __esModule: true, default: "RelatedOfferings" },
    "@/components/RelatedGlossaryTerms": { __esModule: true, default: "RelatedGlossaryTerms" },
    "@/components/VertalisTextBox": { __esModule: true, default: "VertalisTextBox" },
    "@/components/StructuredData": { JsonLd: "JsonLd", getPersonReference: () => ({}), getPublisher: () => ({}) },
    "@/lib/social-metadata": { sharedOpenGraph: {}, sharedTwitter: {} },
    "@/lib/site": { siteUrl: "https://vertalislegal.com" },
    "@/lib/insight-dates": helper.exports,
    "../ArticleContents": { __esModule: true, default: "ArticleContents" },
    "../reading.css": {},
    "../categories": categories.exports,
    "../data": { insightPosts: posts, getInsightPost: slug => posts.find(post => post.slug === slug) },
    "../../services/data": { practices: [] },
  };
  const context = vm.createContext({ exports: {}, require: name => {
    if (!(name in imports)) throw new Error("Unexpected import: " + name);
    return imports[name];
  } });
  vm.runInContext(pageCode, context);
  function nodes(node) {
    if (Array.isArray(node)) return node.flatMap(nodes);
    if (!node || !node.props) return [];
    return [node, ...nodes(node.props.children)];
  }
  const legacyIso = value => {
    const parsed = value ? Date.parse(value) : NaN;
    return Number.isNaN(parsed) ? undefined : new Date(parsed).toISOString();
  };
  (async () => {
    const actual = [];
    const legacy = [];
    for (const post of posts) {
      const tree = await context.exports.default({ params: Promise.resolve({ slug: post.slug }) });
      const rendered = nodes(tree);
      const schema = rendered.find(node => node.type === "JsonLd").props.data;
      actual.push({
        slug: post.slug, published: schema.datePublished, updated: schema.dateModified,
        times: rendered.filter(node => node.type === "time").map(node => ({ dateTime: node.props.dateTime, label: node.props.children })),
      });
      const published = legacyIso(post.date);
      const updated = legacyIso(post.updatedDate) ?? published;
      legacy.push({
        slug: post.slug, published, updated,
        times: [...(post.date ? [{ dateTime: published, label: post.date }] : []), ...(post.updatedDate ? [{ dateTime: updated, label: post.updatedDate }] : [])],
      });
    }
    process.stdout.write(JSON.stringify({ actual, legacy }));
  })().catch(error => { console.error(error); process.exitCode = 1; });
`;

function renderIn(timezone) {
  const result = spawnSync(process.execPath, ["-e", renderScript], {
    env: { ...process.env, TZ: timezone },
    input: JSON.stringify({ helperCode, categoryCode, pageCode, posts }),
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}

const utc = renderIn("UTC");
const expected = utc.legacy.map(({ slug, times }) => {
  const labels = times.map(({ dateTime, label }) => ({
    label, dateTime: dateTime.slice(0, /^[A-Za-z]+ [0-9]{4}$/.test(label) ? 7 : 10),
  }));
  const result = { slug, times: labels };
  if (labels[0]?.dateTime.length === 10) result.published = labels[0].dateTime;
  if (labels[1]?.dateTime.length === 10) result.updated = labels[1].dateTime;
  return result;
});

test("authored month, full English, and ISO dates retain only their stated precision", () => {
  assert.equal(insightDay("April 2026"), undefined);
  assert.equal(insightDay("April 1, 2026"), "2026-04-01");
  assert.equal(insightDateToIso("April 2026"), "2026-04");
  assert.equal(insightDateToIso("November 6, 2026"), "2026-11-06");
  assert.equal(insightDateToIso("2026-09-04"), "2026-09-04");
  assert.equal(insightDateToIso("February 29, 2024"), "2024-02-29");
  for (const date of [undefined, "", "February 29, 2026", "2026-02-30", "2026-13-01", "April 0, 2026", "04/05/2026", "2026-09-04T10:00:00"]) {
    assert.equal(insightDateToIso(date), undefined, `Should not guess a date for ${date}`);
  }
});

for (const timezone of ["UTC", "America/Chicago", "Asia/Tokyo", "Pacific/Auckland"]) {
  test(`${timezone}: all ${posts.length} articles preserve authored dates and avoid guessed days or updates`, () => {
    const result = timezone === "UTC" ? utc : renderIn(timezone);
    assert.deepEqual(result.actual, expected);
    if (timezone !== "UTC") {
      assert.notDeepEqual(result.legacy, utc.legacy, "The actual authored corpus must expose the previous local-time parsing bug");
    }
  });
}
