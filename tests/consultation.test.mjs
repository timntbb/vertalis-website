import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

const code = ts.transpileModule(
  readFileSync(new URL("../app/consultation/ConsultationClient.tsx", import.meta.url), "utf8"),
  {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  },
).outputText;

// Run the real component and event handlers with persistent hook state. These
// tests exercise delivery outcomes without a DOM, calendar, analytics, or network.
// Native browser constraint validation is checked as a rendered contract below;
// it is not reimplemented in this harness.
function consultation(deliver = async () => ({ ok: true, json: async () => ({ success: true }) })) {
  const hooks = [];
  const requests = [];
  const events = [];
  const effects = [];
  const focusEvents = [];
  let cursor = 0;
  let tree;
  let query = "view=message";
  let prevented = 0;
  const jsx = (type, props) => ({ type, props });
  function useState(initial) {
    const index = cursor++;
    if (!(index in hooks)) hooks[index] = typeof initial === "function" ? initial() : initial;
    return [hooks[index], next => {
      hooks[index] = typeof next === "function" ? next(hooks[index]) : next;
    }];
  }
  const imports = {
    "react/jsx-runtime": { jsx, jsxs: jsx, Fragment: "Fragment" },
    react: {
      useState,
      useRef: initial => useState(() => ({ current: initial }))[0],
      useEffect: (effect, dependencies) => {
        const index = cursor++;
        const previous = hooks[index];
        if (!previous || dependencies.some((value, index) => !Object.is(value, previous[index]))) {
          hooks[index] = dependencies;
          effects.push(effect);
        }
      },
    },
    "next/dynamic": { __esModule: true, default: () => "BookingCalendar" },
    "next/link": { __esModule: true, default: "Link" },
    "next/navigation": {
      useRouter: () => ({ replace: url => { query = url.split("?")[1] ?? ""; } }),
      useSearchParams: () => new URLSearchParams(query),
    },
    "lucide-react": { CalendarDays: "CalendarDays", ChevronDown: "ChevronDown", MessageSquare: "MessageSquare" },
    "@/lib/analytics": { trackEvent: (name, properties) => events.push({ name, properties }) },
    "@/lib/site": { siteInfo: { email: "contact@example.test" } },
  };
  const context = vm.createContext({
    exports: {},
    URLSearchParams,
    fetch: (url, options) => {
      requests.push({ url, options });
      return deliver(url, options);
    },
    require: name => {
      assert.ok(name in imports, `Unexpected runtime import: ${name}`);
      return imports[name];
    },
  });
  vm.runInContext(code, context);
  function render() {
    cursor = 0;
    tree = context.exports.default();
    for (const node of nodes()) {
      if (typeof node.props.ref === "function") {
        node.props.ref({ focus: () => focusEvents.push(text(node).trim()) });
      }
    }
    for (const effect of effects.splice(0)) effect();
  }
  function nodes() {
    function visit(node) {
      if (Array.isArray(node)) return node.flatMap(visit);
      if (!node || typeof node !== "object" || !node.props) return [];
      return [node, ...visit(node.props.children)];
    }
    return visit(tree);
  }
  function find(predicate) {
    const matching = nodes().filter(predicate);
    assert.equal(matching.length, 1, "Expected one matching rendered control");
    return matching[0];
  }
  function text(node) {
    if (Array.isArray(node)) return node.map(text).join("");
    if (node == null || typeof node === "boolean") return "";
    return typeof node === "object" ? text(node.props?.children) : String(node);
  }
  const api = {
    requests,
    events,
    focusEvents,
    render,
    find,
    nodes,
    get prevented() { return prevented; },
    field: name => find(node => node.props.name === name),
    values: () => Object.fromEntries(nodes().filter(node => node.props.name).map(node => [node.props.name, node.props.value])),
    messages: role => nodes().filter(node => node.props.role === role).map(text),
    submit: () => find(node => node.type === "form").props.onSubmit({ preventDefault() { prevented++; } }),
    change(name, value) {
      api.field(name).props.onChange({ target: { name, value } });
      render();
    },
    fill(values) {
      for (const [name, value] of Object.entries(values)) api.change(name, value);
    },
    activate(label) {
      find(node => node.type === "button" && text(node).trim() === label).props.onClick();
    },
    navigate(nextQuery) {
      query = nextQuery;
      render();
    },
  };
  render();
  return api;
}

const valid = {
  name: "  Alex Example  ", email: " alex@example.test ", details: "  Review a proposed business agreement.  ",
  company: "  Example Company  ", phone: "  555-0100  ", companyWebsite: " https://example.test ",
  matterType: "Contracts & Transactions",
};

test("panel mode switches restore focus after navigation without moving focus on initial load, top controls, or history navigation", () => {
  const ui = consultation();
  assert.deepEqual(ui.focusEvents, []);

  ui.activate("View available times");
  assert.deepEqual(ui.focusEvents, [], "Focus waits until the selected view renders");
  ui.render();
  assert.deepEqual(ui.focusEvents, ["Schedule a free consultation"]);

  ui.activate("send a message");
  assert.equal(ui.focusEvents.length, 1);
  ui.render();
  assert.deepEqual(ui.focusEvents, ["Schedule a free consultation", "Send a message"]);

  ui.activate("Schedule a free consultation");
  ui.render();
  ui.navigate("view=message");
  ui.navigate("view=schedule");
  ui.activate("Send a message");
  ui.render();
  assert.equal(ui.focusEvents.length, 2, "Persistent controls and browser navigation keep their normal focus behavior");
  assert.equal(ui.requests.length, 0);
});

test("renders native required, email, URL, and length constraints without bypass flags", () => {
  const ui = consultation();
  assert.notEqual(ui.find(node => node.type === "form").props.noValidate, true);
  assert.notEqual(ui.find(node => node.props.type === "submit").props.formNoValidate, true);
  for (const name of ["name", "email", "details"]) assert.equal(ui.field(name).props.required, true);
  assert.equal(ui.field("email").props.type, "email");
  assert.equal(ui.field("companyWebsite").props.type, "url");
  for (const name of ["name", "email", "details", "company", "phone", "companyWebsite"]) {
    assert.ok(ui.field(name).props.maxLength > 0, `${name} must have an input length bound`);
  }
});

for (const name of ["name", "email", "details"]) {
  test(`defensively blocks an empty or whitespace-only ${name} without losing entries`, async () => {
    for (const value of ["", "  \n  "]) {
      const ui = consultation();
      ui.fill({ ...valid, [name]: value });
      const entered = ui.values();
      await ui.submit();
      ui.render();
      assert.equal(ui.prevented, 1);
      assert.equal(ui.requests.length, 0);
      assert.equal(ui.events.length, 0);
      assert.equal(ui.messages("alert").length, 1);
      assert.deepEqual(ui.values(), entered);
    }
  });
}

test("confirmed delivery sends entered information and records one lead without personal data", async () => {
  const ui = consultation();
  ui.fill(valid);
  await ui.submit();
  ui.render();
  assert.equal(ui.requests.length, 1);
  const { url, options } = ui.requests[0];
  assert.equal(url, "/api/contact");
  assert.equal(options.method, "POST");
  assert.equal(options.headers["Content-Type"], "application/json");
  const body = JSON.parse(options.body);
  assert.equal(body.name, valid.name.trim());
  assert.equal(body.email, valid.email.trim());
  assert.equal(body.company, valid.company.trim());
  for (const field of ["details", "phone", "companyWebsite", "matterType"]) assert.ok(body.message.includes(valid[field].trim()));
  assert.equal(ui.messages("alert").length, 0);
  assert.match(ui.messages("status").join(" "), /message has been sent/i);
  assert.equal(ui.find(node => node.props.type === "submit").props.disabled, true);
  assert.deepEqual(JSON.parse(JSON.stringify(ui.events)), [
    { name: "generate_lead", properties: "message" },
  ]);
  await ui.submit();
  assert.equal(ui.requests.length, 1, "A confirmed message cannot be resent unchanged");
});

const failures = [
  ["non-success HTTP response", async () => ({ ok: false, json: async () => ({ success: true }) })],
  ["unconfirmed JSON response", async () => ({ ok: true, json: async () => ({}) })],
  ["false confirmation", async () => ({ ok: true, json: async () => ({ success: false }) })],
  ["truthy non-boolean confirmation", async () => ({ ok: true, json: async () => ({ success: "true" }) })],
  ["null JSON response", async () => ({ ok: true, json: async () => null })],
  ["invalid JSON response", async () => ({ ok: true, json: async () => { throw new SyntaxError("Not JSON"); } })],
  ["network failure", async () => { throw new TypeError("Offline"); }],
];

for (const [label, deliver] of failures) {
  test(`${label} retains all entries, explains uncertainty, and permits retry`, async () => {
    const ui = consultation(deliver);
    ui.fill(valid);
    const entered = ui.values();
    await ui.submit();
    ui.render();
    assert.equal(ui.requests.length, 1);
    assert.deepEqual(ui.values(), entered);
    assert.equal(ui.events.length, 0);
    assert.equal(ui.messages("status").length, 0);
    assert.match(ui.messages("alert").join(" "), /couldn’t confirm delivery.*entries are still here/i);
    assert.equal(ui.find(node => node.props.type === "submit").props.disabled, false);
    assert.equal(ui.find(node => node.type === "fieldset").props.disabled, false);
    assert.equal(ui.find(node => node.type === "form").props["aria-busy"], false);
    assert.ok(ui.nodes().some(node => node.props.href === "mailto:contact@example.test"));
    assert.ok(ui.nodes().some(node => node.props.href === "https://cal.com/vertalislc/legal-consultation"));
  });
}

test("concurrent submits make one request and show pending state until delivery resolves", async () => {
  let resolve;
  const pending = new Promise(done => { resolve = done; });
  const ui = consultation(() => pending);
  ui.fill(valid);
  const first = ui.submit();
  const second = ui.submit();
  ui.render();
  assert.equal(ui.requests.length, 1);
  assert.equal(ui.find(node => node.props.type === "submit").props.disabled, true);
  assert.equal(ui.find(node => node.type === "fieldset").props.disabled, true);
  assert.equal(ui.find(node => node.type === "form").props["aria-busy"], true);
  assert.equal(ui.events.length, 0);
  resolve({ ok: true, json: async () => ({ success: true }) });
  await Promise.all([first, second]);
  ui.render();
  assert.equal(ui.requests.length, 1);
  assert.equal(ui.events.length, 1);
  assert.equal(ui.find(node => node.type === "form").props["aria-busy"], false);
});

test("a failed request can be retried successfully with the retained entries", async () => {
  let attempts = 0;
  const ui = consultation(async () => {
    attempts++;
    if (attempts === 1) throw new TypeError("Offline");
    return { ok: true, json: async () => ({ success: true }) };
  });
  ui.fill(valid);
  await ui.submit();
  ui.render();
  await ui.submit();
  ui.render();
  assert.equal(ui.requests.length, 2);
  assert.equal(ui.requests[0].options.body, ui.requests[1].options.body);
  assert.equal(ui.messages("alert").length, 0);
  assert.equal(ui.events.length, 1);
  assert.match(ui.messages("status").join(" "), /message has been sent/i);
});

test("honeypot acknowledgement never records a lead", async () => {
  const ui = consultation();
  ui.fill({ ...valid, website: "automated input" });
  await ui.submit();
  ui.render();
  assert.equal(JSON.parse(ui.requests[0].options.body).website, "automated input");
  assert.equal(ui.events.length, 0);
});

test("only actual mode switches count, never as acquisition clicks", () => {
  const ui = consultation();
  ui.activate("Send a message");
  ui.activate("Schedule a free consultation");
  ui.render();
  ui.activate("send a message");
  assert.deepEqual(ui.events, [
    { name: "consultation_mode_change", properties: "schedule" },
    { name: "consultation_mode_change", properties: "message" },
  ]);
});
