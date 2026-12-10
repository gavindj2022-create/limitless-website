import assert from "node:assert/strict";
import test from "node:test";
import {
  BANNED_PATTERNS,
  BRAND_NAME,
  CONTACT,
  GUARANTEE_LINE,
  PLANS,
  PLANS_HEADLINE,
  SMS_CONSENT,
} from "../lib/site-content.ts";

test("every plan bullet is 5 words or fewer", () => {
  for (const plan of PLANS) {
    for (const bullet of plan.bullets) {
      const words = bullet.trim().split(/\s+/).length;
      assert.ok(words <= 5, `"${bullet}" has ${words} words`);
    }
  }
});

test("plans match the approved prices", () => {
  assert.deepEqual(PLANS.map((p) => p.name), ["Bronze", "Silver", "Gold", "Website"]);
  assert.deepEqual(PLANS.map((p) => p.price), ["$297", "$497", "$1,497", "$2,497"]);
  assert.equal(PLANS.find((p) => p.name === "Silver").popular, true);
  assert.equal(PLANS.find((p) => p.name === "Website").cadence, "one-time");
  assert.equal(PLANS_HEADLINE, "Pick a plan. Move up anytime.");
  assert.equal(GUARANTEE_LINE, "30-day money-back guarantee. No contract.");
});

test("plan copy has no banned words", () => {
  const copy = [
    BRAND_NAME,
    PLANS_HEADLINE,
    GUARANTEE_LINE,
    SMS_CONSENT.service,
    SMS_CONSENT.marketing,
    ...Object.values(CONTACT),
    ...PLANS.flatMap((p) => [p.name, p.price, p.cadence, ...p.bullets]),
  ].join("\n");
  for (const re of BANNED_PATTERNS) {
    assert.equal(re.test(copy), false, `banned pattern ${re} matched`);
  }
});

test("consent copy names the brand and STOP/HELP", () => {
  for (const text of Object.values(SMS_CONSENT)) {
    for (const needle of [BRAND_NAME, "Msg and data rates may apply", "STOP", "HELP"]) {
      assert.ok(text.includes(needle), `missing "${needle}" in: ${text}`);
    }
  }
});
