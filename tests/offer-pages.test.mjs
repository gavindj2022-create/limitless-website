import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { BANNED_PATTERNS } from "../lib/site-content.ts";

const reviews = readFileSync(new URL("../app/reviews/page.tsx", import.meta.url), "utf8");
const services = readFileSync(new URL("../app/services/page.tsx", import.meta.url), "utf8");

const STEPS = [
  "Job done.",
  "We text: how was it?",
  "Everyone gets your link.",
  "Unhappy? You hear first.",
  "You fix it. Link still goes.",
  "Taps tracked. Reminders stop.",
];

test("/reviews has the H1, the 6 steps in order, and the key lines", () => {
  assert.match(reviews, /<h1>The Google Review Agent<\/h1>/);
  let at = -1;
  for (const step of STEPS) {
    const i = reviews.indexOf(step);
    assert.ok(i > at, `step missing or out of order: ${step}`);
    at = i;
  }
  assert.ok(reviews.includes("Every customer gets your review link."));
  assert.ok(reviews.includes("Unhappy? You hear first, so you can fix it. The link still goes out."));
  assert.ok(reviews.includes("More reviews = higher on Google Maps = more calls."));
  assert.match(reviews, /<Plans \/>/);
  assert.match(reviews, /href="\/book"/);
  assert.ok(reviews.includes("Get my free 17-point audit"));
});

test("/reviews never says only happy customers get the link", () => {
  assert.doesNotMatch(reviews, /only happy/i);
  // No step may tie the link to being happy or to a fix.
  assert.doesNotMatch(reviews, /Happy\? They get/);
  assert.doesNotMatch(reviews, /Fixed\? They get/);
  assert.doesNotMatch(reviews, /Then they get the link/);
});

test("/reviews steps use a 3-column list", () => {
  assert.match(reviews, /styles\.choiceListThree/);
  const css = readFileSync(new URL("../app/consulting.module.css", import.meta.url), "utf8");
  assert.match(css, /\.choiceListThree\{grid-template-columns:repeat\(3,1fr\)\}/);
});

test("/services has 4 cards with 2-3 short bullets each, plus Plans", () => {
  const titles = ["Websites", "Missed call? We text back", "Phone answered day and night", "Chat box on your website"];
  for (const t of titles) assert.ok(services.includes(`"${t}"`), `missing card: ${t}`);
  const block = services.match(/const SERVICES[\s\S]*?\n\];/);
  assert.ok(block, "SERVICES array not found");
  const cards = [...block[0].matchAll(/bullets:\s*\[([^\]]*)\]/g)];
  assert.equal(cards.length, 4);
  for (const c of cards) {
    const bullets = [...c[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
    assert.ok(bullets.length >= 2 && bullets.length <= 3, `bullet count: ${bullets}`);
    for (const b of bullets) assert.ok(b.split(/\s+/).length <= 5, `too long: ${b}`);
  }
  assert.match(services, /<Plans \/>/);
  assert.ok(services.includes("<p>Add these to your plan.</p>"));
  assert.ok(!services.includes("Add these to your reviews."));
});

test("both pages export metadata with a canonical and a trades description", () => {
  for (const [src, path] of [[reviews, "/reviews"], [services, "/services"]]) {
    assert.match(src, /export const metadata/);
    assert.ok(src.includes(`canonical: "${path}"`));
    assert.match(src.match(/description:\s*"([^"]*)"/)[1], /trades/i);
  }
});

test("neither page has banned or tier copy", () => {
  for (const src of [reviews, services]) {
    for (const re of BANNED_PATTERNS) assert.doesNotMatch(src, re, String(re));
    assert.doesNotMatch(src, /tier/i);
  }
});
