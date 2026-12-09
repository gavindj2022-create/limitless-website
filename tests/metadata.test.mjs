import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { BANNED_PATTERNS } from "../lib/site-content.ts";

const root = process.cwd();

test("root metadata and schema describe the review service", () => {
  const layout = readFileSync(join(root, "app/layout.tsx"), "utf8");
  assert.match(layout, /Limitless \| More Google reviews for local trades/);
  assert.doesNotMatch(layout, /Agentic|Founder-led AI/);
  assert.match(layout, /"@type": "ProfessionalService"/);
  assert.match(layout, /"@type": "Person"/);
  assert.match(layout, /Gavin Johnson/);
  assert.match(layout, /Central Illinois/);
  assert.match(layout, /https:\/\/www\.linkedin\.com\/in\/gavin-johnson-lkdn\//);
});

test("sitemap includes public routes and robots hides private APIs", () => {
  const sitemap = readFileSync(join(root, "app/sitemap.ts"), "utf8");
  for (const route of ["/reviews", "/services", "/work", "/about", "/faq", "/book", "/privacy"]) assert.match(sitemap, new RegExp(`"${route}"`));
  assert.doesNotMatch(sitemap, /hear-bella|how-we-help|privacy-security|"\/roi"/);
  const robots = readFileSync(join(root, "app/robots.ts"), "utf8");
  assert.match(robots, /"\/api\/"/);
  // Retired pages redirect, so crawlers must be allowed to follow them.
  assert.doesNotMatch(robots, /hear-bella/);
});

test("share assets remain present", () => {
  for (const filename of ["opengraph-image.tsx", "twitter-image.tsx", "icon.png", "apple-icon.png"]) {
    assert.equal(existsSync(join(root, "app", filename)), true, filename);
  }
});

test("share images are code-generated with the review headline and no banned words", () => {
  for (const old of ["opengraph-image.png", "twitter-image.png"]) {
    assert.equal(existsSync(join(root, "app", old)), false, `${old} must be gone`);
  }
  const og = readFileSync(join(root, "app/opengraph-image.tsx"), "utf8");
  const tw = readFileSync(join(root, "app/twitter-image.tsx"), "utf8");
  assert.match(og, /More 5-star reviews\. More calls from Google\./);
  assert.match(og, /Reviews for local trades/);
  for (const src of [og, tw]) for (const re of BANNED_PATTERNS) assert.doesNotMatch(src, re);
  const layout = readFileSync(join(root, "app/layout.tsx"), "utf8");
  assert.doesNotMatch(layout, /opengraph-image\.png|twitter-image\.png/);
});

test("web manifest text has no banned words and names the review service", async () => {
  const { default: manifest } = await import("../app/manifest.ts");
  const m = manifest();
  for (const field of ["name", "short_name", "description"]) {
    for (const re of BANNED_PATTERNS) assert.doesNotMatch(m[field], re, `${field}: ${re}`);
  }
  assert.match(m.description, /Google review/i);
});
