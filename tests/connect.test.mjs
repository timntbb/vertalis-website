import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

const code = ts.transpileModule(
  readFileSync(new URL("../app/connect/ConnectClient.tsx", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } },
).outputText;

// Execute the actual component's handlers. Only React/framework plumbing, form
// collection, and delivery are mocked; no browser or network is required.
function connect(deliver = async () => ({ ok: true, json: async () => ({ success: true }) })) {
  const hooks = [];
  const requests = [];
  const values = new Map([["email", ""], ["website", ""]]);
  let cursor = 0;
  let tree;
  let resets = 0;
  const form = { values, reset() { resets++; values.set("email", ""); values.set("website", ""); } };
  const jsx = (type, props) => ({ type, props });
  function useState(initial) {
    const index = cursor++;
    if (!(index in hooks)) hooks[index] = typeof initial === "function" ? initial() : initial;
    return [hooks[index], next => { hooks[index] = typeof next === "function" ? next(hooks[index]) : next; }];
  }
  const imports = {
    "react/jsx-runtime": { jsx, jsxs: jsx, Fragment: "Fragment" },
    react: { useState, useRef: initial => useState(() => ({ current: initial }))[0] },
    "next/image": { __esModule: true, default: "Image" },
    "next/link": { __esModule: true, default: "Link" },
    "@/components/VertalisWord": { __esModule: true, default: "VertalisWord" },
    "lucide-react": Object.fromEntries(["ArrowRight", "ArrowUpRight", "AtSign", "Camera", "Globe2", "Mail", "Phone"].map(name => [name, name])),
    "./connect.module.css": { __esModule: true, default: new Proxy({}, { get: (_, key) => key }) },
  };
  const context = vm.createContext({
    exports: {},
    FormData: class {
      constructor(element) { this.values = new Map(element.values); }
      get(name) { return this.values.get(name) ?? null; }
    },
    fetch: (url, options) => { requests.push({ url, options }); return deliver(url, options); },
    require: name => { assert.ok(name in imports, `Unexpected runtime import: ${name}`); return imports[name]; },
  });
  vm.runInContext(code, context);
  function render() { cursor = 0; tree = context.exports.default(); }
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
  const api = {
    requests, render, find,
    get email() { return values.get("email"); },
    get resets() { return resets; },
    feedback: () => find(node => node.props.role === "alert" || node.props.role === "status"),
    changeEmail(value) {
      values.set("email", value);
      find(node => node.props.name === "email").props.onChange();
      render();
    },
    submit: () => find(node => node.type === "form").props.onSubmit({ preventDefault() {}, currentTarget: form }),
  };
  render();
  return api;
}

test("signup uses native email constraints and rejects missing or malformed email", async () => {
  const ui = connect();
  const input = ui.find(node => node.props.name === "email");
  assert.equal(input.props.type, "email");
  assert.equal(input.props.required, true);
  assert.equal(input.props.maxLength, 254);
  assert.notEqual(ui.find(node => node.type === "form").props.noValidate, true);
  for (const email of ["", "  ", "not-an-email", "alex@example"]) {
    ui.changeEmail(email);
    await ui.submit();
    ui.render();
    assert.equal(ui.requests.length, 0);
    assert.equal(ui.resets, 0);
    assert.equal(ui.email, email);
    assert.equal(ui.feedback().props.role, "alert");
  }
});

test("confirmed signup sends the request, resets once, and does not claim list enrollment", async () => {
  const ui = connect();
  ui.changeEmail("  alex@example.test  ");
  await ui.submit();
  ui.render();
  assert.equal(ui.requests.length, 1);
  const { url, options } = ui.requests[0];
  assert.equal(url, "/api/insights-signup");
  assert.equal(options.method, "POST");
  assert.deepEqual(JSON.parse(options.body), { email: "alex@example.test", website: "" });
  assert.equal(ui.resets, 1);
  assert.equal(ui.email, "");
  assert.equal(ui.feedback().props.role, "status");
  assert.match(ui.feedback().props.children, /request.*has been sent/i);
  assert.doesNotMatch(ui.feedback().props.children, /on the.*list|subscribed|enrolled/i);
  assert.equal(ui.find(node => node.props.type === "submit").props.disabled, true);
  await ui.submit();
  assert.equal(ui.requests.length, 1);
  assert.equal(ui.resets, 1);
});

const failures = [
  ["failed HTTP status", async () => ({ ok: false, json: async () => ({ success: true }) })],
  ["missing confirmation", async () => ({ ok: true, json: async () => ({}) })],
  ["false confirmation", async () => ({ ok: true, json: async () => ({ success: false }) })],
  ["truthy non-boolean confirmation", async () => ({ ok: true, json: async () => ({ success: "true" }) })],
  ["null response", async () => ({ ok: true, json: async () => null })],
  ["invalid JSON", async () => ({ ok: true, json: async () => { throw new SyntaxError("Not JSON"); } })],
  ["network error", async () => { throw new TypeError("Offline"); }],
];

for (const [label, deliver] of failures) {
  test(`${label} retains email and permits retry without claiming success`, async () => {
    const ui = connect(deliver);
    ui.changeEmail("alex@example.test");
    await ui.submit();
    ui.render();
    assert.equal(ui.requests.length, 1);
    assert.equal(ui.email, "alex@example.test");
    assert.equal(ui.resets, 0);
    assert.equal(ui.feedback().props.role, "alert");
    assert.match(ui.feedback().props.children, /couldn’t confirm delivery.*email is still here/i);
    assert.equal(ui.find(node => node.props.name === "email").props.disabled, false);
    assert.equal(ui.find(node => node.props.type === "submit").props.disabled, false);
    assert.equal(ui.find(node => node.type === "form").props["aria-busy"], false);
  });
}

test("concurrent submissions send once; failed delivery retains email and can recover", async () => {
  let resolve;
  let attempts = 0;
  const pending = new Promise(done => { resolve = done; });
  const ui = connect(() => ++attempts === 1 ? pending : Promise.resolve({ ok: true, json: async () => ({ success: true }) }));
  ui.changeEmail("alex@example.test");
  const first = ui.submit();
  const duplicate = ui.submit();
  ui.render();
  assert.equal(ui.requests.length, 1);
  assert.equal(ui.find(node => node.props.name === "email").props.disabled, true);
  assert.equal(ui.find(node => node.props.type === "submit").props.disabled, true);
  assert.equal(ui.find(node => node.type === "form").props["aria-busy"], true);
  resolve({ ok: false, json: async () => ({ success: false }) });
  await Promise.all([first, duplicate]);
  ui.render();
  assert.equal(ui.email, "alex@example.test");
  assert.equal(ui.resets, 0);
  await ui.submit();
  ui.render();
  assert.equal(ui.requests.length, 2);
  assert.equal(ui.requests[0].options.body, ui.requests[1].options.body);
  assert.equal(ui.resets, 1);
  assert.match(ui.feedback().props.children, /request.*has been sent/i);
});
