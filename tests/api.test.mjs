import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

const root = new URL("../", import.meta.url);
const compiled = new Map();
function code(path) {
  if (!compiled.has(path)) {
    compiled.set(path, ts.transpileModule(readFileSync(new URL(path, root), "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText);
  }
  return compiled.get(path);
}

const endpoints = [
  {
    name: "contact",
    path: "app/api/contact/route.ts",
    valid: { name: "Alex Example", email: "alex@example.test", company: "Example Company", message: "A private test inquiry.", website: "" },
  },
  { name: "insights signup", path: "app/api/insights-signup/route.ts", valid: { email: "alex@example.test", website: "" } },
];
const accepted = () => ({ data: { id: "synthetic-message-id" }, error: null });
const diagnostic = "PRIVATE_PROVIDER_DIAGNOSTIC alex@example.test synthetic-secret";

// Load the actual routes and shared reader. Resend, environment values, logging,
// and NextResponse are isolated: these tests cannot send messages or read secrets.
function route(endpoint, { deliver = accepted, env = { RESEND_API_KEY: "synthetic-test-key" } } = {}) {
  const calls = [];
  const logs = [];
  const constructors = [];
  const imports = {
    "next/server": {
      NextResponse: { json: (body, options = {}) => new Response(JSON.stringify(body), {
        ...options, headers: { "Content-Type": "application/json" },
      }) },
    },
    resend: { Resend: class {
      constructor(key) {
        constructors.push(key);
        this.emails = { send: async payload => { calls.push(payload); return deliver(payload); } };
      }
    } },
  };
  function load(path) {
    const context = vm.createContext({
      exports: {}, TextDecoder,
      process: { env: { ...env } },
      console: { error: (...args) => logs.push(args) },
      require: name => { assert.ok(name in imports, `Unexpected runtime import: ${name}`); return imports[name]; },
    });
    vm.runInContext(code(path), context);
    return context.exports;
  }
  imports["@/lib/request-validation"] = load("lib/request-validation.ts");
  return { post: load(endpoint.path).POST, calls, logs, constructors };
}

function rawRequest(body, headers = {}) {
  return new Request("https://preview.example.test/api/test", {
    method: "POST", body, duplex: "half",
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });
}
const jsonRequest = (body, headers) => rawRequest(JSON.stringify(body), headers);
async function rejected(api, response, status) {
  assert.equal(response.status, status);
  const body = await response.json();
  assert.notEqual(body.success, true);
  assert.equal(typeof body.error, "string");
  assert.equal(api.calls.length, 0);
  return body;
}

for (const endpoint of endpoints) {
  test(`${endpoint.name}: valid input sends one plain-text request and confirms provider acceptance`, async () => {
    const api = route(endpoint, { env: {
      RESEND_API_KEY: "synthetic-test-key", RESEND_FROM_EMAIL: "sender@example.test", CONTACT_TO_EMAIL: "recipient@example.test",
    } });
    const input = { ...endpoint.valid, email: "  alex@example.test  " };
    const response = await api.post(jsonRequest(input));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { success: true });
    assert.equal(api.calls.length, 1);
    assert.equal(api.calls[0].replyTo, "alex@example.test");
    assert.equal(api.calls[0].from, "sender@example.test");
    assert.deepEqual(Array.from(api.calls[0].to), ["recipient@example.test"]);
    assert.match(api.calls[0].text, /alex@example\.test/);
    assert.equal(api.calls[0].html, undefined);
    if (endpoint.name === "contact") {
      assert.ok(api.calls[0].text.includes(input.message));
      assert.ok(api.calls[0].text.includes(input.company));
    } else {
      assert.match(api.calls[0].text, /requested Vertalis updates/);
    }
    assert.equal(api.logs.length, 0);
  });

  test(`${endpoint.name}: malformed JSON, non-object bodies, and missing fields never call the provider`, async () => {
    const api = route(endpoint);
    for (const raw of ["", "{", "null", "[]", "true", "42", '"text"', "{}"] ) {
      await rejected(api, await api.post(rawRequest(raw)), 400);
    }
    assert.equal(api.logs.length, 0);
  });

  test(`${endpoint.name}: invalid field types and malformed email are rejected without exposing input`, async () => {
    const api = route(endpoint);
    for (const field of ["email", "website"]) {
      for (const value of [null, 12, true, [], {}]) {
        await rejected(api, await api.post(jsonRequest({ ...endpoint.valid, [field]: value })), 400);
      }
    }
    for (const email of ["", "  ", "alex", "alex@example", "alex@@example.test", "alex example@example.test", "<alex@example.test>", "alex@example.test\r\nBcc: other@example.test"]) {
      const body = await rejected(api, await api.post(jsonRequest({ ...endpoint.valid, email })), 400);
      if (email.trim()) assert.ok(!JSON.stringify(body).includes(email));
    }
    assert.equal(api.logs.length, 0);
  });

  test(`${endpoint.name}: email boundary is accepted and overlong email/honeypot fields are rejected`, async () => {
    const email = `${"a".repeat(64)}@${"b".repeat(63)}.${"c".repeat(63)}.${"d".repeat(61)}`;
    assert.equal(email.length, 254);
    const success = route(endpoint);
    assert.equal((await success.post(jsonRequest({ ...endpoint.valid, email }))).status, 200);
    assert.equal(success.calls.length, 1);
    const invalid = route(endpoint);
    await rejected(invalid, await invalid.post(jsonRequest({ ...endpoint.valid, email: `a${email}` })), 400);
    await rejected(invalid, await invalid.post(jsonRequest({ ...endpoint.valid, website: "x".repeat(501) })), 400);
  });

  test(`${endpoint.name}: honeypot acknowledgement never constructs a provider or logs personal data`, async () => {
    const api = route(endpoint, { env: {} });
    const response = await api.post(jsonRequest({ website: "https://automated.example.test" }));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { success: true });
    assert.equal(api.calls.length, 0);
    assert.equal(api.constructors.length, 0);
    assert.equal(api.logs.length, 0);
  });

  test(`${endpoint.name}: unsupported content types fail before provider access`, async () => {
    const api = route(endpoint);
    for (const contentType of ["text/plain", "application/x-www-form-urlencoded"]) {
      await rejected(api, await api.post(jsonRequest(endpoint.valid, { "Content-Type": contentType })), 415);
    }
  });

  test(`${endpoint.name}: exactly 16 KiB is accepted but an additional byte is rejected`, async () => {
    const unpadded = JSON.stringify({ ...endpoint.valid, padding: "" });
    const exact = JSON.stringify({ ...endpoint.valid, padding: "x".repeat(16 * 1024 - Buffer.byteLength(unpadded)) });
    assert.equal(Buffer.byteLength(exact), 16 * 1024);
    const success = route(endpoint);
    assert.equal((await success.post(rawRequest(exact))).status, 200);
    assert.equal(success.calls.length, 1);
    const invalid = route(endpoint);
    await rejected(invalid, await invalid.post(rawRequest(`${exact} `)), 413);
    await rejected(invalid, await invalid.post(jsonRequest(endpoint.valid, { "Content-Length": String(16 * 1024 + 1) })), 413);
  });

  test(`${endpoint.name}: byte limit counts multibyte text rather than JavaScript character length`, async () => {
    const raw = JSON.stringify({ ...endpoint.valid, padding: "🙂".repeat(4500) });
    assert.ok(raw.length < 16 * 1024);
    assert.ok(Buffer.byteLength(raw) > 16 * 1024);
    const api = route(endpoint);
    await rejected(api, await api.post(rawRequest(raw)), 413);
  });

  test(`${endpoint.name}: overflow cancels a chunked body despite a false Content-Length`, async () => {
    let cancelled = false;
    const body = new ReadableStream({
      start(controller) { controller.enqueue(new Uint8Array(16 * 1024 + 1).fill(32)); },
      cancel() { cancelled = true; },
    });
    const api = route(endpoint);
    await rejected(api, await api.post(rawRequest(body, { "Content-Length": "1" })), 413);
    assert.equal(cancelled, true);
  });

  test(`${endpoint.name}: UTF-8 split across chunks is decoded correctly`, async () => {
    const bytes = new TextEncoder().encode(JSON.stringify({ ...endpoint.valid, padding: "café — example" }));
    let index = 0;
    const body = new ReadableStream({
      pull(controller) {
        if (index === bytes.length) controller.close();
        else controller.enqueue(bytes.slice(index, ++index));
      },
    });
    const api = route(endpoint);
    assert.equal((await api.post(rawRequest(body))).status, 200);
    assert.equal(api.calls.length, 1);
  });

  test(`${endpoint.name}: invalid UTF-8 and broken streams do not reach the provider or leak diagnostics`, async () => {
    const encoder = new TextEncoder();
    const prefix = encoder.encode(`${JSON.stringify(endpoint.valid).slice(0, -1)},"padding":"`);
    const bytes = new Uint8Array([...prefix, 0xff, ...encoder.encode('"}')]);
    const api = route(endpoint);
    await rejected(api, await api.post(rawRequest(bytes)), 400);
    const stream = new ReadableStream({ start(controller) { controller.error(new Error(diagnostic)); } });
    const response = await rejected(api, await api.post(rawRequest(stream)), 400);
    assert.ok(!JSON.stringify({ response, logs: api.logs }).includes(diagnostic));
  });

  test(`${endpoint.name}: missing configuration is a generic service failure, not a successful submission`, async () => {
    const api = route(endpoint, { env: {} });
    const response = await rejected(api, await api.post(jsonRequest(endpoint.valid)), 503);
    assert.equal(api.constructors.length, 0);
    assert.doesNotMatch(JSON.stringify({ response, logs: api.logs }), /RESEND|API_KEY|alex@example\.test|configured/);
  });

  test(`${endpoint.name}: ambiguous provider responses never fabricate success`, async () => {
    const ambiguous = [null, {}, { data: null, error: null }, { data: {}, error: null },
      { data: { id: "" }, error: null }, { data: { id: "  " }, error: null }, { data: { id: 42 }, error: null },
      { data: { id: "synthetic-id" }, error: { message: diagnostic } }];
    for (const result of ambiguous) {
      const api = route(endpoint, { deliver: () => result });
      const response = await api.post(jsonRequest(endpoint.valid));
      assert.equal(response.status, 503);
      assert.equal(api.calls.length, 1);
      const body = await response.json();
      assert.notEqual(body.success, true);
      const exposed = JSON.stringify({ body, logs: api.logs });
      for (const value of [...Object.values(endpoint.valid), diagnostic].filter(Boolean)) assert.ok(!exposed.includes(value));
    }
  });

  test(`${endpoint.name}: provider rejection and exceptions return the same private service failure`, async () => {
    const responses = [];
    for (const deliver of [() => ({ data: null, error: { message: diagnostic } }), () => { throw new Error(diagnostic); }]) {
      const api = route(endpoint, { deliver });
      const response = await api.post(jsonRequest(endpoint.valid));
      assert.equal(response.status, 503);
      assert.equal(api.calls.length, 1);
      const body = await response.json();
      assert.notEqual(body.success, true);
      const exposed = JSON.stringify({ body, logs: api.logs });
      for (const value of [...Object.values(endpoint.valid), diagnostic, "synthetic-test-key"].filter(Boolean)) assert.ok(!exposed.includes(value));
      responses.push(body);
    }
    assert.deepEqual(responses[0], responses[1]);
  });
}

test("contact: required fields, optional types, and header control characters are checked before sending", async () => {
  const endpoint = endpoints[0];
  const api = route(endpoint);
  for (const field of ["name", "message"]) {
    for (const value of [undefined, "", " \n ", null, [], 12]) {
      await rejected(api, await api.post(jsonRequest({ ...endpoint.valid, [field]: value })), 400);
    }
  }
  for (const company of [null, 12, [], {}]) {
    await rejected(api, await api.post(jsonRequest({ ...endpoint.valid, company })), 400);
  }
  for (const field of ["name", "company"]) {
    for (const value of ["Example\r\nBcc: other@example.test", "Example\u0000", "Example\u2028Line"]) {
      await rejected(api, await api.post(jsonRequest({ ...endpoint.valid, [field]: value })), 400);
    }
  }
});

test("contact: maximum field sizes and multiline messages remain usable", async () => {
  const endpoint = endpoints[0];
  const input = { ...endpoint.valid, name: "A".repeat(120), company: "C".repeat(160), message: `First line\n\t${"m".repeat(4988)}` };
  assert.equal(input.message.length, 5000);
  const api = route(endpoint);
  assert.equal((await api.post(jsonRequest(input))).status, 200);
  assert.equal(api.calls.length, 1);
  assert.ok(api.calls[0].text.includes(input.message));
  for (const [field, length] of [["name", 121], ["company", 161], ["message", 5001]]) {
    const invalid = route(endpoint);
    await rejected(invalid, await invalid.post(jsonRequest({ ...endpoint.valid, [field]: "x".repeat(length) })), 400);
  }
});

test("contact: optional company and honeypot may be omitted", async () => {
  const endpoint = endpoints[0];
  const api = route(endpoint);
  const { name, email, message } = endpoint.valid;
  assert.equal((await api.post(jsonRequest({ name, email, message }))).status, 200);
  assert.equal(api.calls.length, 1);
  assert.match(api.calls[0].text, /Company: Not provided/);
});
