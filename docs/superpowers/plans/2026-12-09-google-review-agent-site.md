# Google Review Agent Site Switch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn golimitlessagi.com from "AI consulting" into a plain-words site that sells the Google Review Agent to home service trades. It gets 4 priced plans, a free 17-point audit claim form, A2P-ready consent and legal pages, and lead sync into GHL.

**Architecture:** Keep the existing Next.js App Router site, its layout, photo and films. Put every repeated fact (brand name, contact details, plans, consent copy) in one content module that pages and tests read. Leads keep the current Resend email path and also sync to the Limitless GHL sub-account through a server-only helper that never blocks the form.

**Tech Stack:** Next.js 16 App Router (read `node_modules/next/dist/docs/` before writing route or metadata code), React, CSS modules, zod, Resend, node:test (Node 25), Vercel.

**Spec:** `docs/superpowers/specs/2026-12-09-google-review-agent-site-design.md` (approved by Gav 2026-12-09). Read it before any task.

## Global Constraints

- Copy: 8th-grade words. Max 5 words per bullet. No em-dash (`—`). Say what a thing does ("Missed call? We text back"). Never write "tier".
- Banned in anything a visitor can see (text, title, meta, alt, OG, JSON-LD, emails, chat): `AI`, `agentic`, `agent`/`agents` (only allowed inside "Google Review Agent"), `GoHighLevel`, `HighLevel`, `LeadConnector`, `LLC`, `Bella`, `Front Desk Agent`, `missed-call text back`, `win-back`, `reactivation`, `workflow`, `CRM`, `funnel`, `SMS`.
- Never say only happy customers get the review link. Say every customer gets asked.
- No invented numbers, reviews or quotes. J.E. Ward is named, with no quote.
- Brand constant `BRAND_NAME = "Limitless"`. Contact: limitlessgav@gmail.com, (309) 340-2657, 271 E Old Hickory St, Metamora, IL 61548. Calendar: https://calendar.app.google/CaCfThGeGv6bMpXX9
- Plans (exact): Bronze $297/mo, Silver $497/mo (most popular), Gold $1,500/mo, Website $2,500 one-time. Guarantee line: "30-day money-back guarantee. No contract." Plans headline: "Pick a plan. Move up anytime."
- Keep the homepage hero photo `/consulting/gav-founder-city.webp`, `DotCloud`, and the films. Never overwrite a file under `public/media` or `public/brand`. Ship a new filename instead.
- Removed pages are archived to `C:\Users\ninja\Archive\limitless-website-2026-12-09\` before `git rm`.
- Work on a new branch `review-agent-site` cut from `main` (`bfab37a`). Commit per task. **No push and no production deploy without Gav's yes.** Preview deploys are fine.
- Secrets live only in Vercel env vars and the vault `_secrets/`. Never in code or the browser.
- Tests: `node --test "tests/**/*.mjs"` (the glob is required on Node 25). Build: `npm run build`. Lint: `npm run lint`.

## Review Focus

1. Form sent with both text boxes unchecked → it succeeds, and nothing marks them as consenting. Test: Task 3 `audit claim accepts both consent boxes false`.
2. GHL is down, slow or rejects the token → the form still says thanks, and the email still goes. Test: Task 2 `sync never throws and times out at 5s`, Task 3 `capture accepts when GHL fails`.
3. Phone typed as `(309) 340-2657`, `309.340.2657` or `+1 309 340 2657` → accepted, sent to GHL as `+13093402657`. Test: Task 2 `toE164 normalizes US formats`.
4. A banned word sneaks in through metadata, alt text, OG tags or JSON-LD → caught by scanning the built HTML. Test: Task 1 `built pages contain no banned words`.
5. Old URLs (`/how-we-help`, `/roi`, `/hear-bella`, `/privacy-security`, `/leak-audit`) → a 301 to a live page, not a 404. Test: Task 9 `old pages redirect`.

---

### Task 1: Content module + banned-word guard

**Files:**
- Create: `lib/site-content.ts`
- Create: `tests/site-content.test.mjs`
- Create: `tests/banned-words.test.mjs`
- Create: `scripts/scan-built-html.mjs`

**Interfaces:**
- Produces: `BRAND_NAME: string`, `CONTACT: { email: string; phoneDisplay: string; phoneE164: string; address: string; calendarUrl: string }`, `PLANS: Plan[]` where `type Plan = { id: "bronze" | "silver" | "gold" | "website"; name: string; price: string; cadence: "/mo" | "one-time"; popular?: boolean; bullets: string[] }`, `PLANS_HEADLINE`, `GUARANTEE_LINE`, `BANNED_PATTERNS: RegExp[]` (Global Constraints list plus the em-dash `—`), `SMS_CONSENT: { service: string; marketing: string }`.
- `scanHtml(html: string): string[]` (exported from `scripts/scan-built-html.mjs`) strips `<script>`/`<style>` bodies but keeps attribute text (`alt`, `content`, `title`) and JSON-LD. It returns the banned matches it finds.

- [ ] **Step 1: Write failing tests.** `site-content.test.mjs`:
  - `every plan bullet is 5 words or fewer`: split on whitespace, `<= 5`, for every bullet in `PLANS`.
  - `plans match the approved prices`: names `["Bronze","Silver","Gold","Website"]`, prices `["$297","$497","$1,500","$2,500"]`, Silver `popular === true`, Website `cadence === "one-time"`.
  - `plan copy has no banned words`: run `BANNED_PATTERNS` over all copy in the module.
  - `consent copy names the brand and STOP/HELP`: both `SMS_CONSENT` strings include `BRAND_NAME`, "Msg and data rates may apply", "STOP", "HELP".

  `banned-words.test.mjs`:
  - `built pages contain no banned words`: find every `*.html` under `.next/server/app`. Skip with a clear message if `.next` is missing. Assert `scanHtml(file)` is empty.
  - `scanHtml catches alt and meta text`: unit-check on `<img alt="AI helper">` and `<meta content="HighLevel">`.
  - `"Google Review Agent" is allowed`: unit-check.
- [ ] **Step 2: Run it.** `node --test "tests/site-content.test.mjs" "tests/banned-words.test.mjs"`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement** `lib/site-content.ts` with the exact plan copy below, plus `scripts/scan-built-html.mjs`.
  - Bronze: "Texts every customer after jobs", "Sends your Google review link", "Unhappy? You hear first", "Shows who tapped the link"
  - Silver: "Everything in Bronze", "We reply to your reviews", "Missed call? We text back", "Chat box on your website", "One text to old customers"
  - Gold: "Everything in Silver", "We answer your phone 24/7", "New leads texted in seconds", "Customers book online themselves", "Reminder texts before each job", "Monthly texts to old customers", "Free website after 3 months", "Monthly call with Gavin"
  - Website: "Website built for you", "Built for Google searches", "Quote form on every page"
  - `SMS_CONSENT.service`: "Yes, text me about my audit and appointments from Limitless. Message frequency varies. Msg and data rates may apply. Reply STOP to stop, HELP for help."
  - `SMS_CONSENT.marketing`: "Yes, send me tips and offers by text from Limitless. Up to 4 msgs/month. Msg and data rates may apply. Reply STOP to stop, HELP for help."
  - Build both strings from `BRAND_NAME`.
- [ ] **Step 4: Run the tests.** Expected: the site-content tests PASS. The built-pages test SKIPS until Task 10 builds.
- [ ] **Step 5: Commit.** `feat: site content module and banned-word guard`

### Task 2: GHL lead sync helper

**Files:**
- Create: `lib/ghl.ts`
- Create: `tests/ghl.test.mjs`
- Reference only: `C:\Users\ninja\je-ward-review-tap\src\index.js` (working GHL API v2 call with a Private Integration Token: header and `Version` format)

**Interfaces:**
- Produces: `type GhlLead = { name: string; email?: string; phone: string; business?: string; tags: string[]; note: string; consent: { service: boolean; marketing: boolean; at: string; page: string; ip: string } }`
- `toE164(phone: string): string | null` (US only, 10 digits, or 11 starting with 1)
- `syncLeadToGhl(lead: GhlLead, deps?: { fetchImpl?: typeof fetch; env?: Record<string, string | undefined> }): Promise<{ ok: boolean; skipped?: boolean; error?: string }>`
- Env: `GHL_SYNC` (`"on"` enables it), `GHL_PIT`, `GHL_LOCATION_ID`, `GHL_PIPELINE_ID`, `GHL_AUDIT_STAGE_ID`.

- [ ] **Step 1: Write failing tests** (inject `fetchImpl` and `env`):
  - `toE164 normalizes US formats`: `(309) 340-2657`, `309.340.2657` and `+1 309 340 2657` all give `+13093402657`. `12345` gives `null`.
  - `skips when GHL_SYNC is not on`: returns `{ ok: false, skipped: true }`, and fetch is never called.
  - `upserts contact with tags then creates opportunity`: the first call's URL ends `/contacts/upsert`, the body has `locationId`, `phone: "+13093402657"`, and tags include `audit-claim`. The second call's URL ends `/opportunities/`, with body `pipelineId`, `pipelineStageId`, `contactId` from the first response.
  - `consent tags only when true`: `sms-service-consent` and `sms-marketing-consent` appear only when the matching flag is true.
  - `sync never throws and times out at 5s`: a fetch that rejects gives `{ ok: false, error }`. A fetch that never resolves gives `ok: false` within 5s (use `AbortSignal.timeout(5000)`, and inject a short timeout for the test).
- [ ] **Step 2: Run it.** `node --test "tests/ghl.test.mjs"`. Expected: FAIL.
- [ ] **Step 3: Implement `lib/ghl.ts`.** Base URL `https://services.leadconnectorhq.com`, headers `Authorization: Bearer ${GHL_PIT}` and `Version: 2021-07-28` (confirm against the reference worker). Write the consent timestamp, page and IP into the contact note body (a `/contacts/{id}/notes` call) so the opt-in proof lives in GHL.
- [ ] **Step 4: Run the tests.** Expected: PASS.
- [ ] **Step 5: Commit.** `feat: GHL lead sync helper with consent tags`

### Task 3: Audit claim + callback capture with consent

**Files:**
- Modify: `lib/validation.ts` (add `auditClaimSchema`, add consent to `callbackSchema`, remove `consultingLeadSchema` once nothing imports it)
- Modify: `lib/lead-capture.ts`, `lib/email-templates.ts`, `lib/sheet-log.ts` (field names only)
- Modify: `app/api/audit-lead/route.ts`, `app/api/callback/route.ts`
- Test: `tests/audit-claim.test.mjs`

**Interfaces:**
- Consumes: `syncLeadToGhl`, `GhlLead` (Task 2), `SMS_CONSENT`, `BRAND_NAME` (Task 1).
- Produces: `auditClaimSchema` = `{ name (1-120), business (1-160), phone (10+ digits), email (valid), listing (optional, max 500), trade: enum ["Roofing","HVAC","Plumbing","Junk removal","Other"], smsService: boolean default false, smsMarketing: boolean default false, page (default "/book"), website (honeypot) }`. `type AuditClaim`.
- `captureAuditClaim(claim: AuditClaim, meta: { ip: string; at: string }, deps?: { sendEmail?: ...; sync?: typeof syncLeadToGhl }): Promise<{ accepted: boolean; ghl: boolean }>`.
- `/api/audit-lead` POST accepts `AuditClaim`. `/api/callback` POST accepts `{ name, phone, bestTime, smsService, smsMarketing, website }`.

- [ ] **Step 1: Write failing tests:**
  - `audit claim accepts both consent boxes false`: parse a valid claim without consent fields. Both default to `false`.
  - `audit claim requires phone and business`.
  - `capture accepts when GHL fails`: `sync` returns `{ ok: false }` and `sendEmail` returns true. Result is `{ accepted: true, ghl: false }`.
  - `capture rejects only when email fails and GHL fails`: result `accepted: false`.
  - `owner email shows both consent answers and timestamp`: the rendered email html includes "Service texts: No" / "Marketing texts: No" and the `at` value.
  - `honeypot filled never syncs`: the route-level helper returns ok, and `sync` is not called. Test `captureAuditClaim`'s caller logic by extracting it into `handleAuditClaim(body, meta, deps)` in `lib/lead-capture.ts`.
- [ ] **Step 2: Run it.** `node --test "tests/audit-claim.test.mjs"`. Expected: FAIL.
- [ ] **Step 3: Implement.** Tags: `audit-claim` for audits, `callback-request` for callbacks. Owner email subject: "New free 17-point audit request". Autoreply text (when `LEAD_AUTOREPLY=on`): "Got it, {name}. Gavin will check your business on 17 points, then call you to go over it. Pick a time: {calendarUrl}". Remove the "free AI audit" wording.
- [ ] **Step 4: Run all tests.** `node --test "tests/**/*.mjs"`. Expected: the new tests PASS. Fix old tests that import removed names.
- [ ] **Step 5: Commit.** `feat: audit claim and callback capture with text consent`

### Task 4: Consent checkboxes, audit form, callback form

**Files:**
- Create: `components/SmsConsent.tsx`
- Create: `components/AuditClaimForm.tsx` (replaces `components/ConsultingLeadForm.tsx`, which gets archived)
- Modify: `app/book/page.tsx`, `components/GavinOptions.tsx`
- Test: `tests/forms.test.mjs`

**Interfaces:**
- Consumes: `SMS_CONSENT`, `CONTACT` (Task 1). Posts to `/api/audit-lead` and `/api/callback` (Task 3 shapes).
- Produces: `<SmsConsent value={{ service: boolean; marketing: boolean }} onChange={(v) => void} />`

- [ ] **Step 1: Write failing source tests** (same `readFileSync` + regex style as `tests/homepage-content.test.mjs`):
  - `consent boxes start unchecked and are optional`: `SmsConsent.tsx` has two `type="checkbox"`, has no `defaultChecked`, no `checked={true}` and no `required`, and links `/privacy` and `/terms`.
  - `audit form fields`: `AuditClaimForm.tsx` has inputs named `name`, `business`, `phone`, `email`, `listing`, `trade` and the hidden honeypot `website`, renders `<SmsConsent`, and has the button text "Get my free 17-point audit".
  - `thank-you shows the calendar`: the form success state contains `CONTACT.calendarUrl` or the literal calendar URL.
  - `callback form has consent`: `GavinOptions.tsx` renders `<SmsConsent`.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement.** `/book` heading "Get your free 17-point audit". Subline: "We check 17 things that bring you calls. Then we go over it together in 15 minutes." Trade is a `<select>`. Keep the "Prefer to pick a time?" calendar link.
- [ ] **Step 4: Run the tests, then `npm run lint`.** Expected: PASS and clean.
- [ ] **Step 5: Commit.** `feat: A2P-ready audit and callback forms`

### Task 5: Plans section component

**Files:**
- Create: `components/Plans.tsx`, `components/Plans.module.css`
- Test: `tests/plans.test.mjs`

**Interfaces:**
- Consumes: `PLANS`, `PLANS_HEADLINE`, `GUARANTEE_LINE` (Task 1).
- Produces: `<Plans />` (no props). Section `id="plans"`. Every card ends with a link to `/book` labeled "Start with a free audit".

- [ ] **Step 1: Write a failing test.** `Plans.tsx` imports `PLANS`, maps over it (no hard-coded prices in the component), renders `PLANS_HEADLINE` and `GUARANTEE_LINE`, and marks `popular` with the text "Most popular".
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement.** Style it with the existing cream/ink/tan/cyan tokens from `app/globals.css`. 4 columns on desktop, stacked on mobile.
- [ ] **Step 4: Run the test.** Expected: PASS.
- [ ] **Step 5: Commit.** `feat: plans section`

### Task 6: Home, nav, footer, site metadata

**Files:**
- Modify: `app/page.tsx`, `app/consulting.module.css` (only if layout classes need it), `components/Nav.tsx`, `components/Footer.tsx`, `app/layout.tsx` (default title, description, OG/Twitter text), `components/StickyMobileCTA.tsx`
- Modify: `tests/homepage-content.test.mjs` (replace locked old copy with new locked copy), `tests/metadata.test.mjs`

**Interfaces:**
- Consumes: `CONTACT`, `BRAND_NAME`. Links to `/reviews`, `/services`, `/book`, `#plans` on `/reviews`.

- [ ] **Step 1: Update the tests first:**
  - Home keeps `src="/consulting/gav-founder-city.webp"`, `alt="Gavin Johnson, founder of Limitless"`, `<DotCloud />`, `film="/media/dawn"`.
  - Home contains "More 5-star reviews. More calls from Google." and "Get my free 17-point audit".
  - Home has no "AI. Made Simple.", no "Where are you with AI?" and no "Agentic solutions".
  - Nav links: "Google Review Agent" `/reviews`, "Services" `/services`, "Our work", "About", "FAQ", button "Free audit" `/book`.
  - Root metadata title: "Limitless | More Google reviews for local trades".
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Hero subline: "We text your customers after every job. They leave Google reviews. You show up higher on Google Maps."
  - Replace the "Where are you with AI?" strip with "How it works", 4 items: "Job done", "We text them", "Review goes up", "You rank higher".
  - Proof line: "Live now for J.E. Ward, a junk removal company near Peoria."
  - The "Wake up ahead" film stays. New words: heading "Wake up to new reviews.", line "Your phone fills with 5-stars while you work."
  - Tagline under the logo: "Reviews for local trades".
- [ ] **Step 4: Run the tests and lint.** Expected: PASS.
- [ ] **Step 5: Commit.** `feat: home and nav for the Google Review Agent`

### Task 7: `/reviews` and `/services` pages

**Files:**
- Create: `app/reviews/page.tsx`, `app/services/page.tsx` (reuse `app/consulting.module.css` classes)
- Test: `tests/offer-pages.test.mjs`

**Interfaces:**
- Consumes: `<Plans />` (Task 5), `CONTACT`.

- [ ] **Step 1: Write failing tests:**
  - `/reviews` has H1 "The Google Review Agent", the 4 steps, the sentence "Every customer gets your review link.", the unhappy-customer line "Unhappy? You hear first, so you can fix it. Then they get the link too.", `<Plans />`, and a CTA to `/book`.
  - `/reviews` never matches `/only happy/i`.
  - `/services` has 4 cards titled "Websites", "Missed call? We text back", "Phone answered day and night" and "Chat box on your website", each with 2-3 bullets of max 5 words, plus `<Plans />`.
  - Both export `metadata` with a canonical and a description mentioning trades.
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - `/reviews` steps (max 5 words each): "Job done." / "We text: how was it?" / "Happy? They get your link." / "Unhappy? You hear first." / "Fixed? They get the link." / "Taps tracked. Reminders stop."
  - Why-it-matters block: "More reviews = higher on Google Maps = more calls." No made-up stats.
- [ ] **Step 4: Run the tests.** Expected: PASS.
- [ ] **Step 5: Commit.** `feat: review agent and services pages`

### Task 8: Work, About, FAQ, chat bubble

**Files:**
- Modify: `app/work/page.tsx`, `components/WorkTiles.tsx`, `app/about/page.tsx`, `app/faq/page.tsx`, `components/FAQSection.tsx`, `components/FaqAsk.tsx`, `components/BellaChat.tsx`, `lib/bella-faq-match.ts`, `app/api/chat/route.ts`
- Archive then `git rm`: `lib/bella-audit.ts`, `lib/bella-prompt.ts` (plus their tests if any)
- Modify: `tests/bella-faq.test.mjs`
- Remove `@anthropic-ai/sdk` from `package.json` if nothing else imports it.

**Interfaces:**
- `matchBellaQuestion(message)` keeps its name and return type (internal only). `/api/chat` accepts only the ask action and returns canned replies. The audit action is gone, and its chip points to `/book`.

- [ ] **Step 1: Update the tests:**
  - FAQ cases map to ids `cost`, `services`, `reviews`, `unhappy`, `start`, `gavin`, `contract`, `setup`.
  - The greeting reply contains no "Bella"/"agent".
  - `/api/chat` route source has no `anthropic` import.
  - The chat button label is "Questions?".
  - `/work` lists J.E. Ward first and contains no "Memory system" or "Custom builds".
  - `/about` has no "AI".
  - The FAQ page has the questions: "How do more reviews get me calls?", "What does my customer get?", "What if a customer is unhappy?", "How much does it cost?", "Is there a contract?", "How fast is setup?", "Do I need to be good with tech?".
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Setup answer: "Live in about a week. Phone carriers approve texting first."
  - Unhappy answer: "You get an alert first. You fix it. Then they still get your review link."
  - Cost answer lists the 4 plans from `PLANS` (import them, don't retype).
  - Update `metadata` (title, description, canonical) on `/work`, `/about` and `/faq` for trades and Google reviews.
  - About keeps Eureka College, the rental business and Central Illinois. Replace the AI sentence with "I started Limitless to help local trades get found on Google." Keep only stats with a named source.
- [ ] **Step 4: Run all tests and lint.** Expected: PASS.
- [ ] **Step 5: Commit.** `feat: work, about, faq and plain chat bubble`

### Task 9: Legal pages, redirects, sitemap, robots, structured data

**Files:**
- Modify: `app/privacy/page.tsx`, `app/terms/page.tsx`, `next.config.ts` (redirects), `app/sitemap.ts`, `app/robots.ts`, `app/layout.tsx` (JSON-LD)
- Archive then `git rm`: `app/how-we-help/`, `app/roi/`, `app/hear-bella/`, `app/privacy-security/`, `components/experience/HearBella.tsx` (if unused)
- Test: `tests/legal-seo.test.mjs`

**Interfaces:**
- Consumes: `BRAND_NAME`, `CONTACT`, `PLANS`, `GUARANTEE_LINE`.

- [ ] **Step 1: Write failing tests:**
  - `privacy has the A2P non-sharing clause`: it matches "Mobile numbers and text opt-in data are never shared with or sold to third parties or affiliates for marketing or promotional purposes", plus "Message frequency varies", "Msg and data rates may apply", "STOP", "HELP".
  - `terms has a Text messages section`: a heading "Text messages" plus the program name "Limitless updates", "STOP", "HELP", "Carriers are not liable for delayed or undelivered messages", a link to `/privacy`, and `CONTACT.email` / `CONTACT.phoneDisplay`.
  - `terms match the offer`: mentions "No contract", "30-day money-back", "one-time" for Website.
  - `legal pages have no AI receptionist section`: no "receptionist", no "Bella".
  - `old pages redirect`: `next.config.ts` has permanent redirects `/how-we-help` → `/reviews`, `/roi` → `/reviews`, `/hear-bella` → `/`, `/privacy-security` → `/privacy`. The existing `/leak-audit` → `/book` stays.
  - `only one privacy URL is linked`: no file under `app/` or `components/` links `/privacy-security`.
  - `sitemap lists the new pages`: includes `/reviews` and `/services`, excludes the removed pages.
  - `JSON-LD is a ProfessionalService with offers and no rating`: the layout has `"@type": "ProfessionalService"`, `areaServed` Central Illinois, one `Offer` per plan, and no `AggregateRating`.
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Privacy: describe service providers in plain words ("our email provider", "our customer database and texting provider") with no brand names. Keep the mailing address. "Last updated: December 9, 2026".
  - Terms: same date. Gold free website rule in plain words: "The website is free once you have paid 3 months of Gold. If you cancel sooner, the site comes down or you pay $2,500."
- [ ] **Step 4: Run all tests, lint and build.** Expected: PASS.
- [ ] **Step 5: Commit.** `feat: A2P legal pages, redirects and SEO data`

### Task 10: Prove it on a preview

**Files:** none new.

- [ ] **Step 1:** Run `npm run build`, then `npm run lint`, then `node --test "tests/**/*.mjs"`. Expected: all green, and `built pages contain no banned words` now runs (no skip) and PASSES.
- [ ] **Step 2:** Run `npx vercel deploy` (preview, **no** `--prod`). Expected: a preview URL.
- [ ] **Step 3:** At 375px width, click through `/`, `/reviews`, `/services`, `/work`, `/about`, `/faq`, `/book`, `/gavin`, `/privacy`, `/terms`, plus each old URL from the Review Focus list. Expected: no console errors, no 404s, plans readable, and the consent boxes unchecked.
- [ ] **Step 4:** Submit one audit claim on the preview with both boxes unchecked, and one with both checked. Expected: two owner emails showing consent No/Yes. If Gav has created the GHL token and the env vars are set: the contact, tags and opportunity are visible in the Limitless sub-account. Otherwise mark the GHL sync "built, not verified".
- [ ] **Step 5:** Report to Gav with the preview URL, screenshots and test output. **Stop.** Push and production deploy (`npx vercel deploy --prod --yes`) happen only after Gav says yes.
