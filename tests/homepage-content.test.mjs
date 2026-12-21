import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), "utf8");

test("home uses the founder hero and keeps the locked short site map", () => {
  const home = read("app/page.tsx");
  assert.match(home, /src="\/consulting\/gav-founder-city\.webp"/);
  assert.match(home, /alt="Gavin Johnson, founder of Limitless"/);
  assert.match(home, /styles\.founderHero/);
  assert.doesNotMatch(home, /hero-counter-loop/);
  assert.match(home, /<DotCloud \/>/);
  assert.match(home, /Your Business Made Simple\./);
  assert.match(home, /Get my free audit/);
  assert.doesNotMatch(home, /17-point/);
  assert.doesNotMatch(home, /Live now/);
  assert.match(home, /Wake up to new reviews\./);
  assert.match(home, /film="\/media\/dawn"/);
  assert.doesNotMatch(home, /AI\. Made Simple|Where are you with AI\?|Agentic solutions|Bella/);
  assert.doesNotMatch(home, /gavin-client-hero|owner-audit|owner-salon|owner-contractor/);
  assert.doesNotMatch(home, /pricing|id="faq"|id="about"/i);
});

test("work and book use only the approved replacement banners", () => {
  const work = read("app/work/page.tsx");
  const book = read("app/book/page.tsx");
  assert.match(work, /work-banner-team-v2\.webp/);
  assert.match(work, /Built for owners like these\./);
  assert.doesNotMatch(work, /owner-audit|owner-salon|owner-contractor/);
  assert.match(book, /book-banner-planning-table-v2\.webp/);
  assert.match(book, /We check 17 things that bring you calls\./);
  assert.match(book, /AuditClaimForm/);
});

test("the locked pages and global Bella mount exist", () => {
  for (const path of ["reviews", "work", "about", "faq", "book", "privacy", "terms"]) {
    assert.match(read(`app/${path}/page.tsx`), /<Nav \/>/, `${path} must use the shared nav`);
  }
  assert.match(read("app/layout.tsx"), /<BellaChat \/>/);
  assert.match(read("app/about/page.tsx"), /CountUpValue/);
  assert.match(read("app/faq/page.tsx"), /faqItems/);
});

test("retired product prices and checkout language are absent from consulting surfaces", () => {
  const files = [
    "app/page.tsx",
    "app/reviews/page.tsx",
    "app/work/page.tsx",
    "app/about/page.tsx",
    "app/faq/page.tsx",
    "app/book/page.tsx",
    "components/BellaChat.tsx",
    "content/faq.ts",
    "lib/email-templates.ts",
  ];
  const source = files.map(read).join("\n");
  assert.doesNotMatch(source, /\$(?:29|199|499)\b/);
  assert.doesNotMatch(source, /Stripe|checkout|pricing tier/i);
  assert.doesNotMatch(read("app/about/page.tsx"), /92873|Our own rental business in 2025/);
});

test("social links hide the unverified Facebook slug", () => {
  const socialConfig = read("content/socials.ts");
  assert.match(socialConfig, /name: "Facebook", href: ""/);
  assert.match(read("components/SocialLinks.tsx"), /filter\(\(social\) => social\.href\)/);
});

test("nav links the review service and a free audit button", () => {
  const nav = read("components/Nav.tsx");
  assert.match(nav, /label: "Google Review Agent", short: "Reviews", href: "\/reviews"/);
  assert.doesNotMatch(nav, /\/services/);
  for (const l of ["Our work", "About", "FAQ"]) assert.match(nav, new RegExp(`label: "${l}"`));
  assert.match(nav, /href="\/book"[^>]*>Free audit</);
});

test("home makes no result promise in the dawn chapter", () => {
  const home = read("app/page.tsx");
  assert.ok(home.includes("Review requests go out while you work."));
  assert.doesNotMatch(home, /fills with 5-stars/);
});
