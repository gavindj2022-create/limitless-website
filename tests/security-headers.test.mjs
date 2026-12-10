import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const cfg = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");

test("security headers: HSTS, CSP, framing, sniffing, opener, no framework banner", () => {
  assert.match(cfg, /Strict-Transport-Security[\s\S]*max-age=63072000; includeSubDomains; preload/);
  assert.match(cfg, /frame-ancestors 'none'/);
  assert.match(cfg, /upgrade-insecure-requests/);
  assert.match(cfg, /X-Frame-Options[\s\S]*DENY/);
  assert.match(cfg, /X-Content-Type-Options[\s\S]*nosniff/);
  assert.match(cfg, /Cross-Origin-Opener-Policy[\s\S]*same-origin/);
  assert.match(cfg, /X-Permitted-Cross-Domain-Policies[\s\S]*none/);
  assert.match(cfg, /poweredByHeader: false/);
});

test("security.txt tells researchers how to reach us", () => {
  const txt = readFileSync(new URL("../public/.well-known/security.txt", import.meta.url), "utf8");
  assert.match(txt, /^Contact: mailto:/m);
  assert.match(txt, /^Expires: /m);
});
