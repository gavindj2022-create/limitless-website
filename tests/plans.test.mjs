import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const src = readFileSync(new URL("../components/Plans.tsx", import.meta.url), "utf8");

test("Plans renders from site-content, with no hard-coded prices", () => {
  assert.match(src, /PLANS\.map\(/);
  assert.match(src, /PLANS_HEADLINE/);
  assert.match(src, /GUARANTEE_LINE/);
  assert.doesNotMatch(src, /\$\d/);
});

test("Plans marks the popular plan and links every card to /book", () => {
  assert.match(src, /plan\.popular/);
  assert.match(src, /Most popular/);
  assert.match(src, /id="plans"/);
  assert.match(src, /href="\/book"/);
  assert.match(src, /Start with a free audit/);
});

test("Plans copy never says tier", () => {
  assert.doesNotMatch(src, /tier/i);
});
