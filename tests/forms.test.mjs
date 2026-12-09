import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), "utf8");

test("consent boxes start unchecked and are optional", () => {
  const src = read("components/SmsConsent.tsx");
  assert.equal((src.match(/type="checkbox"/g) || []).length, 2);
  assert.doesNotMatch(src, /defaultChecked/);
  assert.doesNotMatch(src, /checked=\{true\}/);
  assert.doesNotMatch(src, /\brequired\b/);
  assert.match(src, /href="\/privacy"/);
  assert.match(src, /href="\/terms"/);
});

test("audit form fields", () => {
  const src = read("components/AuditClaimForm.tsx");
  for (const name of ["name", "business", "phone", "email", "listing", "trade", "website"]) {
    assert.match(src, new RegExp(`name="${name}"|text\\("${name}"`), `missing field ${name}`);
  }
  assert.match(src, /<SmsConsent/);
  assert.match(src, /Get my free 17-point audit/);
  assert.match(src, /\/api\/audit-lead/);
});

test("thank-you shows the calendar", () => {
  const src = read("components/AuditClaimForm.tsx");
  assert.match(src, /CONTACT\.calendarUrl|calendar\.app\.google\/CaCfThGeGv6bMpXX9/);
});

test("callback form has consent", () => {
  assert.match(read("components/GavinOptions.tsx"), /<SmsConsent/);
});
