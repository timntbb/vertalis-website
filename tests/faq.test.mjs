import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
import ts from "typescript";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const questions = JSON.parse(read("app/faq/questions.json"));
const ids = JSON.parse(read("lib/content-ids.json"));
function load(file, env) {
  const source = ts.transpileModule(read("app/faq/" + file + ".ts"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const ctx = {
    process: { env: { VERCEL_ENV: env } },
    exports: {},
    require: (key) => {
      if (key === "./questions.json") return questions;
      assert.equal(key, "@/lib/content-ids.json");
      return ids;
    },
  };
  vm.runInNewContext(source, ctx);
  return ctx.exports;
}
test("4E.7 publishes 156 approved answers on twenty-two pages", () => {
  for (const env of ["production", undefined, "preview"]) {
    const { pages, published, directory } = load("registry", env);
    assert.equal(published.length, 22);
    assert.equal(questions.filter(q => q.status === "hold").length, 5);
    assert.equal(pages.length, 22);
    assert.equal(directory.flatMap((t) => t.items).length, 156);
    for (const page of pages) {
      for (const [, href] of page.related) assert.ok(href in ids);
      for (const q of page.items) {
        if (page.status === "preview") {
          assert.equal(env, "preview");
          assert.equal(q.status, "preview");
          assert.ok(q.sources.every(([,url]) => url.startsWith("https://") || url.split("#")[0] in ids));
          continue;
        }
        assert.equal(q.status, "published");
        assert.ok(q.reviewedOn && q.reviewDue > q.reviewedOn);
        assert.ok(q.sources.every(([, url]) => url.startsWith("https://") || url.split("#")[0] in ids));
      }
    }
  }
});
test("owners can search in everyday wording or use a full question", () => {
  const { rank } = load("search");
  const visible = load("registry", "production").directory.flatMap(p => p.items);
  const results = (term) =>
    visible.filter((q) => rank(term, q) > 0).sort((a, b) => rank(term, b) - rank(term, a));
  for (const [term, id] of Object.entries({
    "6 days": "Q201",
    "six days": "Q201",
    "two businesses": "Q194",
    "two business days": "Q660",
    "contract package turnaround": "Q660",
    "fired employee": "Q201",
    "procuring cause": "Q202",
    "let someone go": "Q201",
    "unreturned laptop": "Q307",
    "forced resignation": "Q485",
    "unused PTO": "Q308",
    "damaged equipment": "Q486",
    "commission after termination": "Q202",
    severance: "Q203",
    "expense reimbursement": "Q310",
    "already ran payroll": "Q309",
    "last paycheck": "Q201",
    "free LLC": "Q206",
    "veteran exemption": "Q207",
    "virtual office": "Q210",
    "name reservation": "Q209",
    "rush filing": "Q208",
    "ownership percentage": "Q459",
    "LLC lawyer": "Q460",
    "registered agent": "Q191",
    "P.O. BOX": "Q192",
    "DBA expiration": "Q196",
    "business nickname": "Q194",
    "DBA bank account": "Q214",
    "DBA vs LLC": "Q472",
    "DBA filing fee": "Q471",
    "DBA conversion": "Q215",
  }))
    assert.equal(results(term)[0]?.id, id, term);
  for (const q of visible) assert.equal(results(q.title)[0].id, q.id);
  assert.ok(results("6 days").every(q => !["Q197", "Q215"].includes(q.id)));
  assert.equal(results("unrelatedxyz").length, 0);
});

test("Formation answers retain stable links, filing totals and vetted destinations", () => {
  const page = load("registry", "preview").pages.find((p) => p.slug === "formation-cost");
  assert.equal(page.items.length, 11);
  for (const q of page.items) {
    for (const [, href] of q.links ?? [])
      assert.ok(href.startsWith("#") ? page.items.some((item) => "#" + item.anchor === href) : href in ids);
  }
  for (const link of ["filing-fee", "registered-agent", "mailing-address", "managers-or-members"])
    assert.ok(page.items.some((q) => q.anchor === link));
  const table = page.items.find((q) => q.id === "Q208").table;
  assert.equal(table.rows.length, 4);
  const dollars = (value) => Number(value.replace(/[$,]/g, ""));
  for (const [, extra, total] of table.rows) assert.equal(300 + dollars(extra), dollars(total));
});

test("DBA pilot is entity-focused with preserved anchors, tables and signature example", () => {
  const page = load("registry", "preview").pages.find((p) => p.slug === "assumed-name");
  assert.equal(page.items.length, 12);
  assert.doesNotMatch(JSON.stringify(page), /sole propriet|Q212/i);
  for (const a of ["multiple-dbas", "expiration", "changes", "name-protection"])
    assert.ok(page.items.some((q) => q.anchor === a));
  assert.equal(page.items.filter((q) => q.table).length, 2);
  assert.equal(page.items.find((q) => q.id === "Q214").signature.length, 4);
  for (const q of page.items) for (const [, url] of q.links ?? []) assert.ok(url in ids);
});

test("Employer pilot preserves deep links and the four approved observations", () => {
  const page = load("registry", "preview").pages.find((p) => p.slug === "final-pay");
  assert.equal(page.items.length, 9);
  assert.equal(page.items[0].anchor, "paycheck-deadline");
  assert.equal(page.items[0].table.rows.length, 5);
  assert.equal(page.items.filter((q) => q.personal).length, 3);
  assert.match(page.beforeCard, /conference room/);
  assert.equal(page.invitation.kind, "card");
  assert.equal(page.items.find((q) => q.id === "Q308").policies.length, 2);
  for (const q of page.items)
    for (const [, url] of q.links ?? [])
      assert.ok(url.startsWith("#") ? page.items.some((i) => i.anchor === url.slice(1)) : url in ids);
});

test("4A publishes all five counsel groups with working service anchors", () => {
  const groups = load("registry","production").published.filter(p=>/^V16[5-9]$/.test(ids[p.path]));
  assert.equal(groups.length,5);
  const service = read("components/Counsel.tsx")+read("components/CounselTools.tsx");
  for (const group of groups) {
    assert.equal(group.items.length,6);
    for (const q of group.items) for (const [,url] of q.sources) {
      if(url.startsWith("/services/") && url.includes("#")) assert.ok(service.includes('id="'+url.split("#")[1]+'"'));
    }
  }
});

test("4E.2 API groups are searchable, dated and linked from the production Insight", () => {
  const { published, directory } = load("registry", "production");
  const article = read("app/insights/content/ApiAgreementArticle.tsx");
  assert.doesNotMatch(article, /VERCEL_ENV/);
  for (const path of ["/faq/api-access", "/faq/api-data"]) {
    const page = published.find(p => p.path === path);
    assert.ok(article.includes('href="' + path + '"'));
    assert.equal(page.items.length, 6);
    assert.ok(page.reviewDue > page.reviewedOn);
    for (const q of page.items) {
      assert.ok(directory.some(group => group.items.some(item => item.id === q.id)));
      for (const [, url] of q.links) assert.ok(url in ids);
    }
  }
});

test("4E.3 privacy groups have distinct anchors, searchable answers and registered links in production", () => {
  const { pages, directory } = load("registry", "production");
  const { rank } = load("search");
  const article = read("app/insights/content/PrivacyPolicyArticle.tsx");
  assert.doesNotMatch(article, /VERCEL_ENV/);
  for (const path of ["/faq/privacy-policy-requirements", "/faq/website-tracking-customer-data"]) {
    const group = pages.find(p => p.path === path);
    assert.equal(group.items.length, 7);
    assert.equal(new Set(group.items.map(q => q.anchor)).size, 7);
    assert.ok(article.includes('href="' + path + '"'));
    for (const q of group.items) {
      const entry = directory.flatMap(t => t.items).find(t => t.id === q.id);
      assert.ok(rank(q.title, entry) > 0);
      for (const [, href] of q.links) assert.ok(href in ids);
    }
  }
});

test("4E.4 terms, acceptance and subscription groups have working links, search and separate anchors", () => {
  const { pages, directory } = load("registry", "production");
  const { rank } = load("search");
  const article = read("app/insights/content/OnlineTermsArticle.tsx");
  assert.doesNotMatch(article, /VERCEL_ENV/);
  for (const path of ["/faq/website-terms-of-use", "/faq/online-contract-acceptance", "/faq/subscription-cancellation-refunds"]) {
    const group = pages.find(p => p.path === path);
    assert.equal(group.items.length, 6);
    assert.equal(new Set(group.items.map(q => q.anchor)).size, 6);
    assert.ok(article.includes('href="' + path + '"'));
    for (const q of group.items) {
      const entry = directory.flatMap(t => t.items).find(t => t.id === q.id);
      assert.ok(rank(q.title, entry) > 0);
      for (const [, href] of q.links) assert.ok(href in ids);
    }
  }
  for (const [, href] of article.matchAll(/href="(\/[^"]+)"/g)) assert.ok(href in ids, href);
});
test("4E.5 marketplace groups have working links, search and separate anchors", () => {
  const { pages, directory } = load("registry", "production");
  const { rank } = load("search");
  const article = read("app/insights/content/MarketplaceArticle.tsx");
  assert.doesNotMatch(article, /VERCEL_ENV/);
  for (const path of ["/faq/online-marketplace-seller-agreements", "/faq/marketplace-chargebacks-refunds", "/faq/marketplace-payments-reserves"]) {
    const group = pages.find(p => p.path === path);
    assert.equal(group.items.length, 7);
    assert.equal(new Set(group.items.map(q => q.anchor)).size, 7);
    assert.ok(article.includes('href="' + path + '"'));
    for (const q of group.items) {
      const entry = directory.flatMap(t => t.items).find(t => t.id === q.id);
      assert.ok(rank(q.title, entry) > 0);
      for (const [, href] of q.links) assert.ok(href in ids);
    }
  }
  for (const [, href] of article.matchAll(/href="(\/[^"]+)"/g)) assert.ok(href in ids, href);
});

test("Marketplace exposure separates liquidity, lost commissions, reserves, recoveries and fees", () => {
  const { exposure } = load("../insights/content/exposure");
  const defaults = ["100000", "10", "25000", "20", "0", "0"];
  const result = exposure(defaults);
  assert.equal(result.debit, 2500000);
  assert.equal(result.commission, 250000);
  assert.equal(result.scenarios[0].months, 2.25);
  assert.deepEqual(Array.from(result.scenarios, s => s.loss), [2250000, 1800000, 0]);
  const partial = exposure(["0","10","1000","20","50","15.01"]);
  assert.equal(partial.scenarios[1].loss, 37501);
  assert.equal(partial.scenarios[1].months, null);
  assert.equal(exposure(["50","0","20","0","100","5"]).scenarios[0].loss, 500);
  for (const bad of ["", "-1", "101", "Infinity", "0.001"]) assert.equal(exposure(["50",bad,"20","0","0","0"]), null);
});
test("4E.6 launch groups have working links, search and separate anchors", () => {
  const { pages, directory } = load("registry", "production");
  const { rank } = load("search");
  const article = read("app/insights/content/LaunchArticle.tsx");
  assert.doesNotMatch(article, /VERCEL_ENV/);
  for (const path of ["/faq/software-development-agreements", "/faq/starting-an-online-marketplace", "/faq/software-ownership-developer-access"]) {
    const group = pages.find(p => p.path === path);
    assert.equal(group.items.length, 7);
    assert.equal(new Set(group.items.map(q => q.anchor)).size, 7);
    assert.ok(article.includes('href="' + path + '"'));
    for (const q of group.items) {
      const entry = directory.flatMap(t => t.items).find(t => t.id === q.id);
      assert.ok(rank(q.title, entry) > 0);
      for (const [, href] of q.links) assert.ok(href in ids);
    }
  }
  for (const [, href] of article.matchAll(/href="(\/[^"]+)"/g)) assert.ok(href in ids, href);
});

test("Launch assessment branches include unresolved risks without assigning a compliance score", () => {
  const { questions, checklist } = load("../insights/content/readiness");
  assert.equal(questions.length, 15);
  assert.equal(checklist(["No"]).length, 0);
  const answers = Array(15).fill("No");
  const stages = () => checklist(answers).map(([stage]) => stage);
  assert.ok(!stages().includes("Subscriptions"));
  assert.ok(stages().includes("Agreement records"));
  answers[8] = "Yes";
  assert.ok(stages().includes("Unrecovered payments"));
  answers[9] = "Unsure";
  assert.ok(stages().includes("Payout restrictions"));
  answers.fill("Yes");
  assert.ok(stages().includes("Enterprise customers"));
  assert.ok(!stages().includes("Agreement records"));
  for (let i = 0; i < questions.length; i++) {
    answers.fill("No");
    const before = JSON.stringify(checklist(answers));
    answers[i] = "Yes";
    assert.notEqual(JSON.stringify(checklist(answers)), before, questions[i]);
  }
  const component = read("app/insights/content/LaunchAssessment.tsx");
  assert.doesNotMatch(component, /localStorage|sessionStorage|fetch\(|navigator\.sendBeacon|analytics|document\.cookie/);
});

test("4E.7 personalized discussion lists cannot quote a price or submit answers", () => {
  const { checks, packagePlan } = load("../../components/packagePlan");
  assert.equal(checks.length, 6);
  assert.equal(packagePlan([]), null);
  const result = packagePlan([1,1,1,1,2,0]);
  assert.equal(result.separate, false);
  assert.equal(result.items.length, 6);
  assert.equal(packagePlan([0,0,2,0,3,1]).separate, true);
  assert.equal(packagePlan([2,2,2,0,3,2]).separate, true);
  assert.equal(packagePlan([0,0,2,0,3,0]).items.length, 2);
  assert.doesNotMatch(read("components/PackageCheck.tsx"), /fetch\(|storage|cookie|sendBeacon|\$\d/i);
  const group = load("registry","production").published.find(p => p.path === "/faq/business-contract-package");
  assert.equal(group.items.length,8);
  for (const file of ["app/services/business-contract-package/page.tsx","app/insights/content/ContractCostArticle.tsx"]) {
    for (const [, href] of read(file).matchAll(/href="(\/[^"]+)"/g)) assert.ok(href.split("?")[0] in ids,href);
  }
});
