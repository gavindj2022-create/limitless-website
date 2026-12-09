import test from "node:test";
import assert from "node:assert/strict";
import { toE164, syncLeadToGhl } from "../lib/ghl.ts";

const env = {
  GHL_SYNC: "on",
  GHL_PIT: "pit-test",
  GHL_LOCATION_ID: "loc1",
  GHL_PIPELINE_ID: "pipe1",
  GHL_AUDIT_STAGE_ID: "stage1",
};

const lead = (over = {}) => ({
  name: "Pat Smith",
  email: "pat@example.com",
  phone: "(309) 340-2657",
  business: "Pat's Salon",
  tags: ["audit-claim"],
  note: "Wants an audit",
  consent: { service: true, marketing: true, at: "2026-12-09T10:00:00Z", page: "/audit", ip: "1.2.3.4" },
  ...over,
});

const okFetch = (calls) => async (url, init) => {
  calls.push({ url: String(url), init, body: init?.body ? JSON.parse(init.body) : undefined });
  return new Response(JSON.stringify({ contact: { id: "c123" }, id: "x" }), { status: 200 });
};

test("toE164 normalizes US formats", () => {
  assert.equal(toE164("(309) 340-2657"), "+13093402657");
  assert.equal(toE164("309.340.2657"), "+13093402657");
  assert.equal(toE164("+1 309 340 2657"), "+13093402657");
  assert.equal(toE164("12345"), null);
});

test("skips when GHL_SYNC is not on", async () => {
  let called = false;
  const r = await syncLeadToGhl(lead(), {
    env: { ...env, GHL_SYNC: "off" },
    fetchImpl: async () => { called = true; return new Response("{}"); },
  });
  assert.deepEqual(r, { ok: false, skipped: true });
  assert.equal(called, false);
});

test("upserts contact with tags then creates opportunity", async () => {
  const calls = [];
  const r = await syncLeadToGhl(lead(), { env, fetchImpl: okFetch(calls) });
  assert.equal(r.ok, true);
  assert.ok(calls[0].url.endsWith("/contacts/upsert"));
  assert.equal(calls[0].body.locationId, "loc1");
  assert.equal(calls[0].body.phone, "+13093402657");
  assert.ok(calls[0].body.tags.includes("audit-claim"));
  assert.equal(calls[0].init.headers.Authorization, "Bearer pit-test");
  assert.equal(calls[0].init.headers.Version, "2021-07-28");
  const opp = calls.find((c) => c.url.endsWith("/opportunities/"));
  assert.ok(opp);
  assert.equal(opp.body.pipelineId, "pipe1");
  assert.equal(opp.body.pipelineStageId, "stage1");
  assert.equal(opp.body.contactId, "c123");
  const note = calls.find((c) => c.url.endsWith("/contacts/c123/notes"));
  assert.ok(note);
  assert.match(note.body.body, /2026-12-09T10:00:00Z/);
  assert.match(note.body.body, /\/audit/);
  assert.match(note.body.body, /1\.2\.3\.4/);
});

test("consent tags only when true", async () => {
  let calls = [];
  await syncLeadToGhl(lead(), { env, fetchImpl: okFetch(calls) });
  assert.ok(calls[0].body.tags.includes("sms-service-consent"));
  assert.ok(calls[0].body.tags.includes("sms-marketing-consent"));

  calls = [];
  await syncLeadToGhl(lead({ consent: { service: true, marketing: false, at: "t", page: "/p", ip: "i" } }), { env, fetchImpl: okFetch(calls) });
  assert.ok(calls[0].body.tags.includes("sms-service-consent"));
  assert.ok(!calls[0].body.tags.includes("sms-marketing-consent"));

  calls = [];
  await syncLeadToGhl(lead({ consent: { service: false, marketing: false, at: "t", page: "/p", ip: "i" } }), { env, fetchImpl: okFetch(calls) });
  assert.ok(!calls[0].body.tags.includes("sms-service-consent"));
  assert.ok(!calls[0].body.tags.includes("sms-marketing-consent"));
});

test("sync never throws and times out at 5s", async () => {
  const rej = await syncLeadToGhl(lead(), { env, fetchImpl: async () => { throw new Error("boom"); } });
  assert.equal(rej.ok, false);
  assert.ok(rej.error);

  const start = Date.now();
  const hang = await syncLeadToGhl(lead(), {
    env,
    timeoutMs: 100,
    fetchImpl: (url, init) => new Promise((_, reject) => {
      init.signal.addEventListener("abort", () => reject(new Error("aborted")));
    }),
  });
  assert.equal(hang.ok, false);
  assert.ok(Date.now() - start < 2000);

  const hang2 = await syncLeadToGhl(lead(), { env, timeoutMs: 100, fetchImpl: () => new Promise(() => {}) });
  assert.equal(hang2.ok, false);

  const bad = await syncLeadToGhl(lead(), { env, fetchImpl: async () => new Response("no", { status: 401 }) });
  assert.equal(bad.ok, false);
});
