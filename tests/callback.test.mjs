import test from "node:test";
import assert from "node:assert/strict";
import { handleCallback } from "../lib/lead-capture.ts";

const valid = { name: "Pat Smith", phone: "309.340.2657" };
const meta = { ip: "1.2.3.4", at: "2026-12-09T10:00:00.000Z" };

test("callback honeypot never emails or syncs", async () => {
  let touched = false;
  const r = await handleCallback({ ...valid, website: "http://spam" }, meta, {
    sendEmail: async () => { touched = true; return true; },
    sync: async () => { touched = true; return { ok: true }; },
  });
  assert.equal(r.kind, "discarded");
  assert.equal(touched, false);
});

test("callback consent defaults false, passes through, tags callback-request", async () => {
  let seen;
  const deps = { sendEmail: async () => true, sync: async (lead) => { seen = lead; return { ok: true }; } };
  await handleCallback(valid, meta, deps);
  assert.equal(seen.consent.service, false);
  assert.equal(seen.consent.marketing, false);
  assert.deepEqual(seen.tags, ["callback-request"]);
  await handleCallback({ ...valid, smsService: true, smsMarketing: true }, meta, deps);
  assert.equal(seen.consent.service, true);
  assert.equal(seen.consent.marketing, true);
  assert.equal(seen.consent.at, meta.at);
});

test("callback accepted on email or GHL, rejected only when both fail", async () => {
  const run = (email, ghl) =>
    handleCallback(valid, meta, {
      sendEmail: async () => { if (email === "throw") throw new Error("x"); return email; },
      sync: async () => ({ ok: ghl }),
    });
  assert.equal((await run(true, false)).kind, "ok");
  assert.equal((await run(false, true)).kind, "ok");
  assert.equal((await run("throw", false)).kind, "rejected");
});

test("callback rejects bad phone", async () => {
  assert.equal((await handleCallback({ name: "A", phone: "123" }, meta)).kind, "invalid");
});
