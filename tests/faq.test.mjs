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
test("3B.4 releases only the 32 reviewed answers on three pages", () => {
  for (const env of ["production", undefined, "preview"]) {
    const { pages, published, directory } = load("registry", env);
    assert.equal(published.length, 3);
    assert.equal(questions.filter(q => q.status === "hold").length, 5);
    assert.equal(pages.length, env === "preview" ? 8 : 3);
    assert.equal(directory.flatMap((t) => t.items).length, env === "preview" ? 62 : 32);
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
        assert.ok(q.sources.every(([, url]) => url.startsWith("https://")));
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

test("4A previews 30 counsel questions without committing plans to production", () => {
  const {pages,directory}=load("registry","preview");
  const {rank}=load("search");
  const pilot=pages.filter(p=>p.status==="preview");
  assert.equal(pilot.length,5);
  assert.ok(pilot.every(p=>p.items.length===6));
  const list=directory.flatMap(p=>p.items);
  for(const q of pilot.flatMap(p=>p.items)){
    assert.equal(list.slice().sort((a,b)=>rank(q.title,b)-rank(q.title,a))[0].id,q.id);
  }
  assert.ok(!load("registry","production").pages.some(p=>pilot.some(q=>p.path===q.path)));
});
