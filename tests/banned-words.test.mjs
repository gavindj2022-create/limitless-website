import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { scanHtml } from "../scripts/scan-built-html.mjs";

function htmlFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...htmlFiles(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const canScan = process.env.SCAN_BUILT === "1" && existsSync(".next/BUILD_ID");

test(
  "built pages contain no banned words",
  {
    skip: canScan
      ? false
      : "set SCAN_BUILT=1 and run `npm run build` first (.next/BUILD_ID required)",
  },
  () => {
    const root = ".next/server/app";
    assert.ok(existsSync(root), `${root} missing`);
    const files = htmlFiles(root);
    assert.ok(files.length > 0, "no built html found");
    for (const file of files) {
      assert.deepEqual(scanHtml(readFileSync(file, "utf8")), [], file);
    }
  },
);

test("scanHtml catches alt and meta text", () => {
  assert.ok(scanHtml('<img alt="AI helper">').length > 0);
  assert.ok(scanHtml('<meta content="HighLevel">').length > 0);
  assert.ok(scanHtml('<script type="application/ld+json">{"name":"GoHighLevel"}</script>').length > 0);
});

test("scanHtml ignores script and style bodies", () => {
  assert.deepEqual(scanHtml("<script>var AI = 1;</script><style>.agent{}</style><p>Hi</p>"), []);
});

test('"Google Review Agent" is allowed, standalone agent is not', () => {
  assert.deepEqual(scanHtml("<p>Google Review Agent</p>"), []);
  assert.ok(scanHtml("<p>Our agent helps</p>").length > 0);
  assert.ok(scanHtml("<p>Meet the agents</p>").length > 0);
});

test("scanHtml catches em-dash and whole-word AI only", () => {
  assert.ok(scanHtml("<p>One \u2014 two</p>").length > 0);
  assert.ok(scanHtml("<p>AI tools</p>").length > 0);
  assert.deepEqual(scanHtml("<p>He said email me</p>"), []);
});
