import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { BANNED_PATTERNS, CONTACT, PLANS } from "../lib/site-content.ts";
import { contact } from "../content/contact.ts";

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), "utf8");
// JSX wraps long sentences across lines; collapse whitespace so phrases match.
const flat = (path) => read(path).replace(/\s+/g, " ");

function sourceFiles(dir) {
  return readdirSync(join(root, dir)).flatMap((name) => {
    const rel = `${dir}/${name}`;
    if (statSync(join(root, rel)).isDirectory()) return sourceFiles(rel);
    return /\.(tsx?|mjs|css)$/.test(name) ? [rel] : [];
  });
}

test("privacy has the A2P non-sharing clause", () => {
  const privacy = flat("app/privacy/page.tsx");
  assert.match(
    privacy,
    /Mobile numbers and text opt-in data are never shared with or sold to third parties or affiliates for marketing or promotional purposes/,
  );
  assert.match(privacy, /Message frequency varies/);
  assert.match(privacy, /Msg and data rates may apply/);
  assert.match(privacy, /\bSTOP\b/);
  assert.match(privacy, /\bHELP\b/);
  assert.match(privacy, /Last updated: December 10, 2026/);
  assert.match(privacy, /CONTACT\.address/, "privacy keeps the mailing address");
});

test("privacy names no vendors", () => {
  const privacy = flat("app/privacy/page.tsx");
  for (const vendor of [/Anthropic/, /Retell/, /ElevenLabs/, /Vercel/, /Resend/, /Twilio/, /Google Sheets?/, /Meta Pixel/, /\bGTM\b/]) {
    assert.doesNotMatch(privacy, vendor);
  }
  assert.match(privacy, /our email provider/i);
  assert.match(privacy, /our customer database, texting and phone provider/i);
});

test("terms has a Text messages section", () => {
  const terms = flat("app/terms/page.tsx");
  assert.match(terms, /<h3[^>]*>[^<]*Text messages<\/h3>/);
  // Program name comes from the brand constant, not a hard-coded string.
  assert.match(terms, /Program name:<\/strong> \{BRAND_NAME\} updates\./);
  assert.doesNotMatch(terms, /Limitless updates/);
  assert.match(terms, /\bSTOP\b/);
  assert.match(terms, /\bHELP\b/);
  assert.match(terms, /Carriers are not liable for delayed or undelivered messages/);
  assert.match(terms, /href="\/privacy"/);
  assert.match(terms, /CONTACT\.email/);
  assert.match(terms, /CONTACT\.phoneDisplay/);
  assert.match(terms, /Last updated: December 21, 2026/);
  assert.match(terms, /href="\/sms-terms"/);
  assert.match(terms, /href="\/results-disclaimer"/);
});

test("terms match the offer", () => {
  const terms = flat("app/terms/page.tsx");
  assert.match(terms, /No contract/);
  assert.match(terms, /30-day money-back/);
  assert.match(terms, /If you are not happy in your first 30 days, tell us and we refund your monthly fee\. The one-time Website fee is not covered\./);
  assert.doesNotMatch(terms, /refund what you paid/);
  assert.match(terms, /Website[^.]*one-time/);
  assert.match(terms, /The website is free once you have paid 3 months of Gold\./);
  assert.match(terms, /If you cancel sooner, the site comes down or you pay \{website\.price\}\./);
  assert.equal(PLANS.find((p) => p.id === "website").price, "$2,497");
  assert.match(terms, /PLANS\.map/, "plan prices come from PLANS");
});

test("legal pages have no AI receptionist wording", () => {
  for (const file of ["app/privacy/page.tsx", "app/terms/page.tsx"]) {
    const src = read(file);
    assert.doesNotMatch(src, /receptionist/i, file);
    for (const re of BANNED_PATTERNS) assert.doesNotMatch(src, re, `${file} ${re}`);
  }
});

test("old pages redirect", () => {
  const config = read("next.config.ts");
  const redirect = (from, to) =>
    new RegExp(`\\{ source: "${from}", destination: "${to}", permanent: true \\}`);
  assert.match(config, redirect("/how-we-help", "/reviews"));
  assert.match(config, redirect("/roi", "/reviews"));
  assert.match(config, redirect("/hear-bella", "/"));
  assert.match(config, redirect("/privacy-security", "/privacy"));
  assert.match(config, redirect("/leak-audit", "/book"));
  for (const page of ["how-we-help", "roi", "hear-bella", "privacy-security"]) {
    assert.equal(existsSync(join(root, "app", page)), false, `app/${page} must be removed`);
  }
});

test("only one privacy URL is linked", () => {
  for (const file of [...sourceFiles("app"), ...sourceFiles("components")]) {
    assert.doesNotMatch(read(file), /\/privacy-security/, file);
  }
});

test("sitemap lists the new pages", () => {
  const sitemap = read("app/sitemap.ts");
  for (const route of ["/reviews", "/work", "/privacy", "/terms"]) {
    assert.match(sitemap, new RegExp(`"${route}"`), route);
  }
  for (const route of ["/how-we-help", "/roi", "/hear-bella", "/privacy-security"]) {
    assert.doesNotMatch(sitemap, new RegExp(`"${route}"`), route);
  }
});

test("JSON-LD is a ProfessionalService with offers and no rating", () => {
  const layout = read("app/layout.tsx");
  assert.match(layout, /"@type": "ProfessionalService"/);
  assert.match(layout, /areaServed[\s\S]*Central Illinois/);
  assert.match(layout, /PLANS\.map\(\(plan\) => \(\{\s*"@type": "Offer"/, "one Offer per plan");
  assert.doesNotMatch(layout, /AggregateRating|reviewCount|ratingValue/);
  assert.doesNotMatch(layout, /\bLLC\b/);
  assert.doesNotMatch(layout, /297|497|1,497|2,497/, "prices are not retyped");
  assert.equal(contact.address.oneLine, CONTACT.address, "schema address matches CONTACT");
});

test("privacy says the consent record keeps the IP address", () => {
  const privacy = flat("app/privacy/page.tsx");
  const choices = privacy.match(/Your text choices\.<\/strong>(.*?)<\/p>/);
  assert.ok(choices, "text choices paragraph missing");
  assert.match(choices[1], /IP address/);
});

test("privacy explains Bella calls: recorded, told up front, never sold", () => {
  const src = read("app/privacy/page.tsx");
  assert.match(src, /Phone calls answered by Bella/);
  assert.match(src, /may be recorded/);
  assert.match(src, /We tell\s+callers this at the start/);
  assert.match(src, /never sell\s+them/);
});

test("new legal pages exist, carry the A2P lines, and are linked", () => {
  const pages = ["sms-terms", "results-disclaimer", "data-protection"];
  const footer = read("components/Footer.tsx");
  const sitemap = read("app/sitemap.ts");
  for (const page of pages) {
    const src = read(`app/${page}/page.tsx`);
    assert.match(src, /Last updated: December 21, 2026/, page);
    assert.match(src, /href="\/privacy"|href="\/terms"/, page);
    for (const re of BANNED_PATTERNS) assert.doesNotMatch(src, re, `${page} ${re}`);
    assert.match(footer, new RegExp(`href="/${page}"`), `footer links ${page}`);
    assert.match(sitemap, new RegExp(`"/${page}"`), `sitemap lists ${page}`);
  }
  const text = flat("app/sms-terms/page.tsx");
  for (const re of [/Message frequency varies/, /Msg and data rates may apply/, /\bSTOP\b/, /\bHELP\b/, /Carriers are not liable for delayed or undelivered messages/, /never shared with or sold to third parties or affiliates for marketing or promotional purposes/, /\{BRAND_NAME\} updates\./]) {
    assert.match(text, re);
  }
});
