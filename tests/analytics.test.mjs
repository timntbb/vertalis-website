import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const ids = JSON.parse(read("lib/content-ids.json"));
const compile = path => ts.transpileModule(read(path), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
    jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
}).outputText;
const code = compile("lib/analytics.ts");
const lease = "/insights/can-a-business-get-out-of-a-commercial-lease-in-texas";
const site = "https://vertalislegal.com";
const external = "https://cal.com/vertalislc/legal-consultation";

function client(path = lease, options = {}) {
  const events = [];
  const storage = options.storage ?? new Map();
  let now = 10000000;
  const window = {
    location: new URL(path, site),
    performance: { getEntriesByType: () => [{ type: options.nav ?? "navigate" }] },
    sessionStorage: {
      getItem: k => storage.get(k),
      setItem: (k, v) => storage.set(k, v),
    },
    gtag: (...args) => events.push(args),
    ...options.window,
  };
  class Element {}
  const context = { exports: {}, window, Element, URL, Date: { now: () => now },
    document: { referrer: options.referrer ?? "", getElementById: options.section },
    require: name => { assert.equal(name, "./content-ids.json"); return ids; } };
  vm.runInNewContext(code, context);
  const api = context.exports;
  if (!options.preview) api.startAnalytics();
  function click(href, selector = "article", more = {}) {
    const link = {
      hasAttribute: () => false,
      getAttribute: name => name === "href" ? href : null,
      closest: s => s === selector ? link : null,
    };
    const target = new Element();
    target.closest = s => s === "a[href]" ? link : null;
    api.trackLink({ target, ...more });
  }
  return { api, events, click, storage, window, expire: () => { now += 1800001; } };
}

test("stable public IDs and the lease pilot path", () => {
  assert.equal(new Set(Object.values(ids)).size, Object.keys(ids).length);
  assert.equal(ids[lease], "V068");
  for (const [path, id] of Object.entries(ids)) {
    assert.match(path, /^\/[a-z0-9/-]*$/);
    assert.match(id, /^V\d+$/);
  }
});

test("first page, immediate CTA and placement survive a reload without personal data", () => {
  const c = client(lease + "?email=private@example.test");
  c.window.location = new URL("/services/disputes-litigation/commercial-lease-disputes", site);
  c.click("/consultation?view=schedule&note=private", "main.offering");
  const r = client("/consultation?note=private", { storage: c.storage, nav: "reload" });
  r.api.trackBooking({ uid: "secret", status: "ACCEPTED", email: "private" });
  for (const [, , payload] of [...c.events, ...r.events]) {
    assert.equal(payload.landing_id, "V068");
    assert.equal(payload.origin_id, "V036");
    assert.equal(payload.cta_location, "service_detail");
    assert.equal(payload.destination_mode, "schedule");
    assert.equal("source" in payload, false);
  }
  assert.doesNotMatch(JSON.stringify([c.events, r.events, [...c.storage]]), /private|secret|@/);
});

test("message and schedule links, nested targets and external handoff", () => {
  const c = client();
  c.click("/consultation?view=message", "header, nav");
  c.click("/consultation", ".insight-reading-rail");
  c.click("https://other.test/consultation");
  c.click("https://cal.com/other");
  c.click("#contact");
  c.click(external);
  assert.deepEqual(c.events.map(([,name,p]) => [name,p.destination_mode,p.cta_location]), [
    ["consultation_click","message","navigation"],
    ["consultation_click","schedule","reading_rail"],
    ["calendar_external","schedule","reading_rail"],
  ]);
});

test("direct, expired and modified visits do not inherit an unrelated CTA", () => {
  const c = client();
  c.click("/consultation", "article", { metaKey: true });
  c.api.trackEvent("calendar_ready", "schedule");
  assert.equal(c.events.at(-1)[2].origin_id, "unknown");
  c.click("/consultation");
  const direct = client("/consultation", { storage: new Map(c.storage) });
  direct.api.trackEvent("calendar_ready");
  assert.equal(direct.events[0][2].cta_location, "direct");
  c.expire();
  c.window.location = new URL("/consultation",site);
  c.api.trackEvent("calendar_ready");
  assert.equal(c.events.at(-1)[2].landing_id, "V008");
});

test("malformed saved values and unknown URLs never pass through", () => {
  const c = client("/consultation", { nav: "reload", storage: new Map([["vertalis:consultation:v2",
    JSON.stringify({ at: 10000000, origin_id: "private", landing_id: "private", cta_location: "private" })]]) });
  c.api.trackEvent("generate_lead", { details: "private" });
  const other = client("/private?email=private");
  other.click("/consultation");
  assert.doesNotMatch(JSON.stringify([c.events, other.events]), /private/);
});

test("duplicate and out-of-order callbacks count once per state", () => {
  const {api,events} = client();
  api.trackBooking();
  api.trackBooking({ status:"ACCEPTED" });
  for (const status of ["CANCELLED","PENDING","PENDING","ACCEPTED","ACCEPTED","PENDING"]) {
    api.trackBooking({ uid: "first-secret", status });
  }
  api.trackBooking({ uid:"second-secret", status:"ACCEPTED" });
  assert.deepEqual(events.map(call => call[1]), ["booking_requested","booking_confirmed","booking_confirmed"]);
  assert.doesNotMatch(JSON.stringify(events), /secret/);
});

test("disabled, blocked, and queued analytics never prevent interaction", () => {
  const p = client("/", { preview:true });
  p.api.trackBooking({uid:"secret",status:"ACCEPTED"});
  p.click("/consultation");
  p.api.trackEvent("generate_lead");
  assert.equal(p.storage.size + p.events.length, 0);
  const q = client("/", { window:{ gtag:undefined, sessionStorage:null } });
  q.click("/consultation");
  assert.equal(q.window.dataLayer[0][1], "consultation_click");
  assert.doesNotThrow(() => client("/", { window:{ gtag(){ throw Error("blocked"); } } }).click("/consultation"));
});

const booking = compile("app/consultation/BookingCalendar.tsx");
test("actual embed callbacks handle slow, ready, error and cleanup without network", async () => {
  const c = client("/consultation");
  const listeners = new Map();
  let timer, cleanup;
  const jsx = () => null;
  const imports = {
    "react/jsx-runtime": { jsx, jsxs:jsx },
    react: { useState: () => [false,()=>{}], useEffect: f => { cleanup = f(); } },
    "@/lib/analytics": c.api,
    "@calcom/embed-react": { getCalApi: async () => (action, config) => {
      if (action === "on") listeners.set(config.action,config.callback);
      if (action === "off") listeners.delete(config.action);
    }},
  };
  const ctx = {exports:{},require:k=>imports[k],window:{setTimeout:f=>{timer=f;},clearTimeout:()=>{}}};
  vm.runInNewContext(booking, ctx);
  ctx.exports.default({name:"",email:""});
  await new Promise(resolve=>setImmediate(resolve));
  timer();
  for (const key of ["linkReady","linkReady","linkFailed","linkFailed"]) listeners.get(key)();
  const booked = listeners.get("bookingSuccessfulV2");
  booked({detail:{data:{uid:"a",status:"ACCEPTED"}}});
  cleanup();
  booked({detail:{data:{uid:"b",status:"ACCEPTED"}}});
  assert.equal(listeners.size,0);
  assert.deepEqual(c.events.map(e=>e[1]),["calendar_slow","calendar_ready","calendar_error","booking_confirmed"]);
});

test("article disclosure mounts the calendar only after opening, then keeps it available", () => {
  const c = client();
  let activated = false;
  const jsx = (type,props) => ({type,props});
  const imports = {
    "react/jsx-runtime": { jsx,jsxs:jsx },
    "react": { useState: () => [activated, value=>{activated=value;}] },
    "next/image": "image", "next/link": "link", "lucide-react": { ChevronDown:"icon" },
    "next/dynamic": () => "calendar",
    "@/lib/analytics": c.api, "./AttorneyConsultation.module.css": {},
  };
  imports["@/lib/consultation-scope"] = {consultationScope:"Scope"};
  const ctx = { exports:{}, require:k=>imports[k], window:{matchMedia:()=>({matches:true})} };
  vm.runInNewContext(compile("app/insights/content/AttorneyConsultation.tsx"),ctx);
  function nodes(n) {
    if (Array.isArray(n)) return n.flatMap(nodes);
    return n?.props ? [n,...nodes(n.props.children)] : [];
  }
  const render = () => nodes(ctx.exports.default({topic:"lease", heading:"Question", description:"Description"}));
  const toggle = open => render().find(n=>n.type==="details").props.onToggle({
    currentTarget:{open,scrollIntoView: opt=>assert.equal(opt.behavior,"instant")},
  });
  assert.ok(!render().some(n=>n.type==="calendar"));
  toggle(true);
  assert.equal(render().find(n=>n.type==="calendar").props.namespace,"lease-consultation");
  toggle(false);
  assert.ok(render().some(n=>n.type==="calendar"));
  toggle(true);
  c.api.trackBooking({uid:"private",status:"ACCEPTED"});
  assert.deepEqual(c.events.map(e=>e[1]),["consultation_click","consultation_click","booking_confirmed"]);
  for (const [,,params] of c.events) {
    assert.equal(params.origin_id,"V068");
    assert.equal(params.cta_location,"attorney_card");
  }
  assert.ok(render().some(n=>n.props.href===external));
  assert.ok(render().some(n=>n.props.href==="/about/tim-nichols"));
});

test("Article calendar and fallback keep V043 attribution", () => {
  const c = client("/insights/texas-llc-operating-agreement-checklist");
  c.api.trackAttorneyCard();
  c.click(external, "[data-attorney-card]");
  assert.deepEqual(c.events.map(e => e[1]), ["consultation_click", "calendar_external"]);
  for (const [,,params] of c.events) {
    assert.equal(params.origin_id, "V043");
    assert.equal(params.cta_location, "attorney_card");
  }
});
test("Article calendar and fallback keep V064 attribution", () => {
  const c = client("/insights/you-paid-a-developer-to-build-your-app");
  c.api.trackAttorneyCard();
  c.click(external, "[data-attorney-card]");
  assert.deepEqual(c.events.map(e => e[1]), ["consultation_click", "calendar_external"]);
  for (const [,,params] of c.events) {
    assert.equal(params.origin_id, "V064");
    assert.equal(params.cta_location, "attorney_card");
  }
});
test("Article calendar and fallback keep V047 attribution", () => {
  const c = client("/insights/statement-of-work-drafting");
  c.api.trackAttorneyCard();
  c.click(external, "[data-attorney-card]");
  assert.deepEqual(c.events.map(e => e[1]), ["consultation_click", "calendar_external"]);
  for (const [,,params] of c.events) {
    assert.equal(params.origin_id, "V047");
    assert.equal(params.cta_location, "attorney_card");
  }
});
test("Article calendar and fallback keep V068 attribution", () => {
  const c = client("/insights/can-a-business-get-out-of-a-commercial-lease-in-texas");
  c.api.trackAttorneyCard();
  c.click(external, "[data-attorney-card]");
  assert.deepEqual(c.events.map(e => e[1]), ["consultation_click", "calendar_external"]);
  for (const [,,params] of c.events) {
    assert.equal(params.origin_id, "V068");
    assert.equal(params.cta_location, "attorney_card");
  }
});

test("FAQ events use approved identifiers only and respect preview suppression", () => {
  const preview = client("/faq", { preview: true });
  preview.api.trackFaq("faq_copy", "Q191");
  assert.equal(preview.events.length, 0);
  const c = client("/faq?term=private#private");
  c.api.trackFaq("faq_search", "private");
  c.api.trackFaq("private", "Q191");
  c.api.trackFaq("faq_select", "Q191");
  assert.equal(c.events.length, 2);
  assert.equal(c.events[1][2].question_id, "Q191");
  assert.equal(c.events[1][2].content_id, "V161");
  assert.ok(!JSON.stringify(c.events).includes("private"));
  const pay = client("/faq/final-pay");
  pay.api.trackAttorneyCard();
  assert.equal(pay.events[0][2].origin_id, "V164");
});

test("FAQ attribution uses rendered question IDs for inline and scheduled bookings", () => {
  const section = anchor => anchor === "commissions" ? {dataset:{questionId:"Q202"}} : undefined;
  const c = client("/faq/final-pay#commissions", {section});
  c.api.trackAttorneyCard();
  c.api.trackBooking({uid:"private", status:"ACCEPTED"});
  assert.equal(c.events.at(-1)[2].question_id, "Q202");
  c.click("/consultation?view=schedule");
  const d = client("/consultation", {storage:c.storage,referrer:site+"/faq/final-pay"});
  d.api.trackBooking({uid:"hidden",status:"ACCEPTED"});
  assert.equal(d.events.at(-1)[2].question_id, "Q202");
  assert.doesNotMatch(JSON.stringify(d.events), /commissions|hidden/);
  c.window.location.hash = "#private";
  c.api.trackAttorneyCard();
  assert.equal(c.events.at(-1)[2].question_id, undefined);
  assert.doesNotMatch(JSON.stringify(c.events), /private/);
});

test("4E.7 tracks assessment milestones and package consultation without answers", () => {
  const c = client("/services/business-contract-package");
  c.api.trackEvent("contract_check_start");
  c.api.trackEvent("contract_check_complete", { choices: "sensitive" });
  c.api.trackAttorneyCard();
  assert.deepEqual(c.events.map(e=>e[1]),["contract_check_start","contract_check_complete","consultation_click"]);
  assert.equal(c.events[2][2].origin_id, "V231");
  assert.doesNotMatch(JSON.stringify(c.events),/sensitive|choices/);
});
