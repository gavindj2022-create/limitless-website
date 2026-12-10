import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { BANNED_PATTERNS } from "../lib/site-content.ts";

const reviews = readFileSync(new URL("../app/reviews/page.tsx", import.meta.url), "utf8");
const work = readFileSync(new URL("../app/work/page.tsx", import.meta.url), "utf8");
const services = work;
const tiles = readFileSync(new URL("../components/WorkTiles.tsx", import.meta.url), "utf8");
const faqPage = readFileSync(new URL("../app/faq/page.tsx", import.meta.url), "utf8");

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
  assert.ok(reviews.includes("Get my free audit"));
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

test("/work is just the tiles and Plans; tile details live on the FAQ", () => {
  assert.match(work, /<WorkTiles \/>/);
  assert.match(work, /<Plans \/>/);
  assert.doesNotMatch(work, /ServiceDetails|How each one works/);
  for (const id of ["textback", "phone", "inbox"]) {
    assert.ok(tiles.includes(`href="/faq#${id}"`), `tile link: ${id}`);
    assert.ok(faqPage.includes(`"${id}"`), `faq answer: ${id}`);
  }
  assert.match(faqPage, /<details key=\{item\.id\} id=\{item\.id\}>/);
  assert.match(faqPage, /<FaqHashOpen \/>/);
});

test("both pages export metadata with a canonical and a trades description", () => {
  for (const [src, path] of [[reviews, "/reviews"], [work, "/work"]]) {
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
