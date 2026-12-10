import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { contact } from "../content/contact.ts";

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), "utf8");

function sourceFiles(dir) {
  return readdirSync(join(root, dir)).flatMap((name) => {
    const rel = `${dir}/${name}`;
    if (statSync(join(root, rel)).isDirectory()) return sourceFiles(rel);
    return /\.(tsx?|mjs|json|txt|md)$/.test(name) ? [rel] : [];
  });
}
const publicSource = ["app", "components", "content", "lib", "public"].flatMap(sourceFiles);

test("canonical contact details are the confirmed ones", () => {
  assert.equal(contact.name, "Limitless");
  assert.equal(contact.email, "limitlessgav@gmail.com");
  assert.equal(contact.phone.display, "(309) 340-2657");
  assert.equal(contact.phone.href, "tel:+13093402657");
  assert.equal(contact.address.oneLine, "271 E Old Hickory St, Metamora, IL 61548");
});

test("schema, footer, home, privacy and terms all use the shared contact details", () => {
  const layout = read("app/layout.tsx");
  assert.match(layout, /telephone: contact\.phone\.schema/);
  assert.match(layout, /"@type": "PostalAddress"/);
  assert.doesNotMatch(layout, /312-313-1478|313-1478/);
  // Footer reads content/contact; the legal pages read CONTACT from lib/site-content (same values).
  assert.match(read("components/Footer.tsx"), /contact\.address\.cityLine/, "footer shows city only");
  assert.doesNotMatch(read("components/Footer.tsx"), /address\.oneLine/, "footer hides the street");
  for (const file of ["components/Footer.tsx", "app/privacy/page.tsx", "app/terms/page.tsx"]) {
    const src = read(file);
    if (file !== "components/Footer.tsx") assert.match(src, /CONTACT\.address/, `${file} shows the mailing address`);
    assert.match(src, /contact\.phone\.display|CONTACT\.phoneDisplay/, `${file} shows the phone`);
    assert.match(src, /contact\.email|CONTACT\.email/, `${file} shows the email`);
  }
  const home = read("app/page.tsx");
  assert.match(home, /contact\.phone\.href/);
  assert.doesNotMatch(home, /front desk demo/i);
  assert.match(read("next.config.ts"), /source: "\/contact"/);
});

test("no private address, no LLC, and no Bella demo line anywhere", () => {
  assert.equal("demoPhone" in contact, false);
  for (const file of publicSource) {
    const src = read(file);
    assert.doesNotMatch(src, /Dove\s+L(n|ane)/i, `${file} must not publish the home address`);
    assert.doesNotMatch(src, /Limitless,?\s+LLC/i, `${file} must not call Limitless an LLC`);
    assert.doesNotMatch(src, /313-1478|3123131478|\(312\)\s*313/, `${file} must not publish the Bella demo line (312) 313-1478`);
    assert.doesNotMatch(src, /Call our Front Desk Agent|front desk demo|Call our demo line/i, `${file} must not advertise the demo line`);
  }
});
