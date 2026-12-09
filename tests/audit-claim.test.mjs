import test from "node:test";
import assert from "node:assert/strict";
import { auditClaimSchema } from "../lib/validation.ts";
import { captureAuditClaim, handleAuditClaim } from "../lib/lead-capture.ts";
import { auditClaimNotificationEmail } from "../lib/email-templates.ts";

const valid = {
  name: "Pat Smith",
  business: "Pat Roofing",
  phone: "(309) 340-2657",
  email: "pat@example.com",
  trade: "Roofing",
};
const meta = { ip: "1.2.3.4", at: "2026-12-09T10:00:00.000Z" };

test("audit claim accepts both consent boxes false", () => {
  const r = auditClaimSchema.safeParse(valid);
  assert.equal(r.success, true);
  assert.equal(r.data.smsService, false);
  assert.equal(r.data.smsMarketing, false);
  assert.equal(r.data.page, "/book");
});

test("audit claim requires phone and business", () => {
  assert.equal(auditClaimSchema.safeParse({ ...valid, phone: "" }).success, false);
  assert.equal(auditClaimSchema.safeParse({ ...valid, phone: "12345" }).success, false);
  assert.equal(auditClaimSchema.safeParse({ ...valid, business: "" }).success, false);
});

test("capture accepts when GHL fails", async () => {
  const r = await captureAuditClaim(
    auditClaimSchema.parse(valid),
    meta,
    { sendEmail: async () => true, sync: async () => ({ ok: false }) },
  );
  assert.deepEqual(r, { accepted: true, ghl: false });
});

test("capture accepts on GHL alone when email fails", async () => {
  const r = await captureAuditClaim(
    auditClaimSchema.parse(valid),
    meta,
    { sendEmail: async () => false, sync: async () => ({ ok: true }) },
  );
  assert.deepEqual(r, { accepted: true, ghl: true });
});

test("capture rejects only when email fails and GHL fails", async () => {
  const r = await captureAuditClaim(
    auditClaimSchema.parse(valid),
    meta,
    { sendEmail: async () => { throw new Error("down"); }, sync: async () => ({ ok: false, skipped: true }) },
  );
  assert.equal(r.accepted, false);
});

test("owner email shows both consent answers and timestamp", () => {
  const html = auditClaimNotificationEmail(auditClaimSchema.parse(valid), meta);
  assert.match(html, /Service texts: No/);
  assert.match(html, /Marketing texts: No/);
  assert.ok(html.includes(meta.at));
  assert.match(html, /New free 17-point audit request/);
});

test("honeypot filled never syncs", async () => {
  let synced = false;
  let emailed = false;
  const r = await handleAuditClaim({ ...valid, website: "http://spam" }, meta, {
    sendEmail: async () => { emailed = true; return true; },
    sync: async () => { synced = true; return { ok: true }; },
  });
  assert.equal(r.kind, "discarded");
  assert.equal(synced, false);
  assert.equal(emailed, false);
});

test("consent flags reach GHL as sent", async () => {
  let seen;
  await handleAuditClaim({ ...valid, smsService: true }, meta, {
    sendEmail: async () => true,
    sync: async (lead) => { seen = lead; return { ok: true }; },
  });
  assert.equal(seen.consent.service, true);
  assert.equal(seen.consent.marketing, false);
  assert.ok(seen.tags.includes("audit-claim"));
});
