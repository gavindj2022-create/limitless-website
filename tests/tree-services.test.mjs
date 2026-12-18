import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { BANNED_PATTERNS } from "../lib/site-content.ts";

const page = readFileSync(new URL("../app/tree-services/page.tsx", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");

test("/tree-services has its metadata and canonical", () => {
  assert.match(page, /export const metadata/);
  assert.ok(page.includes('"Tree Service Google Reviews | Limitless"'));
  assert.ok(page.includes('canonical: "/tree-services"'));
  assert.match(page, /openGraph:/);
});

test("/tree-services CTAs use the calendar URL from site-content, never a hard-coded one", () => {
  assert.match(page, /href=\{CONTACT\.calendarUrl\}/);
  assert.doesNotMatch(page, /link\.golimitlessagi\.com/);
});

test("/tree-services has no banned words, prices, ratings, or review gating", () => {
  for (const re of BANNED_PATTERNS) assert.doesNotMatch(page, re, String(re));
  assert.doesNotMatch(page, /\$\d/);
  assert.doesNotMatch(page, /AggregateRating|ratingValue|reviewCount/);
  assert.doesNotMatch(page, /only happy|Happy customer\? They get|Then they get the/i);
});

test("sitemap lists /tree-services", () => {
  assert.match(sitemap, /\["\/tree-services", "monthly", 0\.8\]/);
});
