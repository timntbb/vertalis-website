import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

// Exercise the exported configuration and rendered layout in each environment.
// Mock framework imports only; the environment branches run unchanged.
function loadModule(path, environment) {
  const source = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  const code = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  }).outputText;
  const jsx = (type, props) => ({ type, props });
  const imports = {
    "react/jsx-runtime": { jsx, jsxs: jsx, Fragment: "Fragment" },
    "next/font/google": {
      DM_Sans: () => ({ variable: "sans" }),
      Instrument_Serif: () => ({ variable: "display" }),
      Geist_Mono: () => ({ variable: "mono" }),
    },
    "next/script": { __esModule: true, default: "GoogleAnalyticsScript" },
    "@/components/AnalyticsEvents": { __esModule: true, default: "AnalyticsEvents" },
    "@/components/SiteHeader": { Header: "SiteHeader" },
    "@/components/SiteFooter": { __esModule: true, default: "SiteFooter" },
    "@/components/ScrollReveals": { __esModule: true, default: "ScrollReveals" },
    "@/lib/social-metadata": { sharedOpenGraph: {}, sharedTwitter: {} },
    "./globals.css": {},
  };
  const context = vm.createContext({
    exports: {},
    URL,
    process: { env: environment === undefined ? {} : { VERCEL_ENV: environment } },
    require: name => {
      assert.ok(name in imports, `Unexpected runtime import: ${name}`);
      return imports[name];
    },
  });
  vm.runInContext(code, context);
  return context.exports;
}

for (const environment of [undefined, "development", "preview"]) {
  test(`${environment ?? "unset"}: preview is non-indexable and sends no GA traffic`, async () => {
    const config = loadModule("next.config.ts", environment).default;
    const headers = await config.headers();
    const globalHeaders = headers.find(rule => rule.source === "/:path*");
    assert.match(globalHeaders?.headers.find(header => header.key === "X-Robots-Tag")?.value ?? "", /\bnoindex\b/);
    const robots = loadModule("app/robots.ts", environment).default();
    assert.equal(robots.rules.userAgent, "*");
    assert.equal(robots.rules.disallow, "/");
    assert.equal(robots.sitemap, undefined);
    const layout = loadModule("app/layout.tsx", environment);
    assert.equal(layout.metadata.robots.index, false);
    assert.equal(layout.metadata.robots.follow, false);
    const rendered = JSON.stringify(layout.default({ children: "Page content" }));
    assert.doesNotMatch(rendered, /GoogleAnalyticsScript|AnalyticsEvents|googletagmanager/);
    assert.match(rendered, /Page content/);
    assert.equal(layout.metadata.metadataBase.href, "https://vertalislegal.com/");
  });
}

test("production retains crawler access, canonical identity, and analytics", async () => {
  const environment = "production";
  const config = loadModule("next.config.ts", environment).default;
  const headers = await config.headers();
  assert.ok(!headers.some(rule => rule.headers.some(header => header.key === "X-Robots-Tag")));
  const robots = loadModule("app/robots.ts", environment).default();
  assert.equal(robots.rules.find(rule => rule.userAgent === "*").allow, "/");
  assert.equal(robots.sitemap, "https://vertalislegal.com/sitemap.xml");
  const layout = loadModule("app/layout.tsx", environment);
  assert.equal(layout.metadata.robots, undefined);
  assert.equal(layout.metadata.metadataBase.href, "https://vertalislegal.com/");
  const rendered = JSON.stringify(layout.default({ children: "Page content" }));
  assert.match(rendered, /GoogleAnalyticsScript/);
  assert.match(rendered, /AnalyticsEvents/);
  assert.match(rendered, /G-FJRW82VFMM/);
});
