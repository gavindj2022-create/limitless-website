# Limitless site switch: Google Review Agent (design + build prompt)

Date: 2026-12-09 · Owner: Gav (Gavin Johnson) · Status: APPROVED by Gav 2026-12-09
Brainstorm + grill log: vault `ALFRED/Replies/2026-12-09/0958 - Limitless site switch to Review Engine (brainstorm + grill round 1).md`

## 1. Intent and why
Limitless stops selling "AI consulting" and sells one main product: the **Google Review Agent**, a system that texts a trade business's customers after a job and gets them to leave a Google review. More reviews move the business up in Google Maps results (local SEO). Other services sit on one side page. It's all delivered from Gav's white-labeled GHL agency, but the site never says so.

Buyer: owners of **home service trades** (roofers, HVAC, plumbers, junk removal). Proof: J.E. Ward (junk removal, Peoria area), a live client.

## 2. Goals
- The homepage looks the same (same layout, same photo of Gav, same films/colors). Only the words and the offer change.
- A trade owner understands the offer in 10 seconds and clicks **"Get my free 17-point audit"**.
- Pricing shows every plan with its price, in plain words.
- Forms and legal pages are **A2P 10DLC ready** (carrier text approval) so Limitless can file later with zero site changes.
- Every lead lands in Gav's Limitless GHL sub-account.
- SEO: titles, meta and headings target trades + Google reviews + Google Maps.

## 3. Non-goals
- No Limitless texting goes live now (Gav: skip texting until later). No A2P brand gets filed in this build.
- No GHL page-builder rebuild.
- No new photos or video. Keep the existing media files.
- No ads management, listings or recruiting offers.

## 4. Anti-goals (failure even if it "works")
- The words "AI", "agent" in the robot sense, "agentic", "GoHighLevel", "HighLevel", "LeadConnector" or "LLC" appear anywhere a visitor can see them, including page titles, meta, alt text, the chat bubble, legal pages and form emails. **Exception:** the product name "Google Review Agent" is Gav's choice and stays.
- Jargon a trade owner wouldn't say: "missed-call text back", "win-back", "reactivation", "workflow", "CRM", "funnel", "tier", "SMS".
- Any claim that only happy customers get the review link. Google's policy bans "selectively soliciting positive reviews". Copy must say **every customer gets asked**.
- Invented reviews, numbers, results or testimonials. J.E. Ward is named, **with no quote**.
- Billing claims beyond what's locked below (no setup fees, no contract length beyond "no contract").

## 5. Locked decisions (from the grill)
| # | Decision |
|---|---|
| A1 | Buyer = home service trades |
| A3 | No Limitless texting / A2P filing now |
| A4 | Keep the chat bubble, rename it **"Questions?"**, strip its AI wording ("Bella", "Front Desk Agent") |
| B1 | Main product name = **Google Review Agent** |
| B2 | J.E. Ward named as the proof story, no quote |
| B3 | Side services: Websites, missed calls texted back, phone answered day and night, website chat box |
| B4 | Full A2P-ready forms + legal pages now |
| C1 | **Hybrid:** keep today's Next.js site on Vercel, forms also send leads into the Limitless GHL sub-account |
| C3 | Main button = **free 17-point marketing audit** (Adam Erhart's Local Hero method) |
| D1/D2 | Four plans, all with prices shown (section 7) |
| D4 | "30-day money-back guarantee. No contract." |
| E1 | Website = **$2,500 one-time** |
| E2 | Plan names **Bronze / Silver / Gold / Website** |
| E3 | Copy Adam's audit flow (section 8) |
| Address | 271 E Old Hickory St, Metamora, IL 61548 (Gav confirmed 2026-12-04). Public contact limitlessgav@gmail.com, (309) 340-2657 |

## 6. Copy rules (HARD, from Gav)
- 8th-grade reading level. Short words.
- **Max 5 words per bullet.**
- Say exactly what a thing does. "Missed call? We text back", not "missed-call text back". "One text to old customers", not "win-back".
- Explain plans in plain words ("Pick a plan. Move up anytime."). Never write "tier".
- No em-dashes.

## 7. Pricing section (draft copy, the builder can polish but must keep the rules)
Headline: **Pick a plan. Move up anytime.** Under it: **30-day money-back guarantee. No contract.**

**Bronze, $297/mo (the Google Review Agent)**
- Texts every customer after jobs
- Sends your Google review link
- Unhappy? You hear first
- Shows who tapped the link

**Silver, $497/mo (most popular)**
- Everything in Bronze
- We reply to your reviews
- Missed call? We text back
- Chat box on your website
- One text to old customers

**Gold, $1,500/mo.** Gav said the first draft looked too close to Silver, so this version adds bigger items. **Gav to confirm**, especially the free website:
- Everything in Silver
- We answer your phone 24/7
- New leads texted in seconds
- Customers book online themselves
- Reminder texts before each job
- Monthly texts to old customers
- Free website after 3 months (Gav approved 2026-12-09: the site is built at the start and hosted by Limitless; if they cancel before month 3 the site comes down or they pay the $2,500. The 30-day money-back covers the monthly fee only)
- Monthly call with Gavin

**Website, $2,500 one-time**
- Website built for you
- Built for Google searches
- Quote form on every page

Source for the ladder: Adam Erhart's "Packages & Pricing" + "Agency Offer Construction" notes ($497 reputation / $1,500 follow-up / $2,500 website), with Gav's $297 entry plan added underneath.

## 8. Free 17-point audit flow (Adam's Local Hero method)
1. **Claim form** on the site: name, business name, phone, email, business website or Google listing link, trade (dropdown). Plus the A2P consent boxes (section 10).
2. The lead lands in the Limitless GHL sub-account: contact + tag `audit-claim` + an opportunity in the audit stage of the sales pipeline. Gav also gets an email (existing Resend path).
3. **Gav checks 17 yes/no points himself** before the call (Adam's Audit Checklist) and writes the score out of 17. The prospect fills in nothing beyond the form. Swap Adam's dead "Google Business Chat" point (Google shut it down in 2024) for "chat box on your website".
4. **15-minute results call:** show 2-3 gaps, talk about one, offer the fix, 30-day guarantee.
5. Yes = order form + onboarding call. No = Lost. Maybe = Abandoned + 7-day nurture (GHL side, not this site build).
- After the form, the site shows a thank-you page with Gav's booking calendar (https://calendar.app.google/CaCfThGeGv6bMpXX9) so they can pick the call time right away.

## 9. Page map
| Page | Change |
|---|---|
| `/` Home | Keep layout, photo, films. New headline in the spirit of "More 5-star reviews. More calls from Google." New subline for trades. CTA "Get my free 17-point audit". Replace "Where are you with AI?" strip with a plain "How it works" (job done, we text them, review lands, you rank higher). Short J.E. Ward proof line. Link to pricing. |
| `/reviews` (new) | The Google Review Agent page: how it works in 4 plain steps, why reviews bring calls, what happens with an unhappy customer (you hear first, fix it, they still get the link), pricing section, guarantee, CTA. |
| `/services` (new) | Other services, one short card each: Websites, missed calls texted back, phone answered day and night, website chat box. Each card: what it is + how it helps, max 5-word bullets. Pricing section repeats. |
| `/work` | J.E. Ward first (junk removal, review agent live). Drop the "memory system" and "custom agents" tiles, plus anything AI-flavored. |
| `/about` | Keep Gav's story, Eureka College, rental business proof. Remove "AI will change..." Reword around helping local trades get found. Keep only stats that are sourced. |
| `/faq` | Rewrite for trades: how reviews help Google ranking, what customers receive, unhappy customers, cost, contract, guarantee, setup time, "do I need to be techy?". |
| `/book` | Becomes the audit claim form (section 8) with A2P consent. Keep "Prefer to pick a time?" calendar link. |
| `/gavin` | Keep. Add A2P consent to the call-back form. |
| `/privacy`, `/terms` | Rewrite per section 10. Remove "AI receptionist" / "Bella" sections. |
| `/how-we-help` | 301 redirect to `/reviews`. |
| `/hear-bella`, `/roi`, `/privacy-security` | Remove or redirect (`/privacy-security` to `/privacy`). Builder checks nothing still links to them. |
| Nav | Google Review Agent · Services · Our work · About · FAQ · button "Free audit". Tagline "Agentic solutions" replaced (e.g. "Reviews for local trades"). |
| Chat bubble | Label "Questions?". Rewrite its canned answers for the new offer. No "Bella", no "agent", no AI. If its mini-audit path calls an LLM, remove that path or point it at the audit form. |

## 10. A2P 10DLC requirements (sources: help.gohighlevel.com A2P brand/campaign guide; Twilio errors 30932, 30925, 30908)
**Forms (`/book` audit form, `/gavin` call-back form, any form with a phone field):**
- Phone field stays optional unless the form needs it.
- Two **separate, unchecked, optional** checkboxes. Submitting must work with both unchecked.
  - Service texts: "Yes, text me about my audit and appointments from Limitless. Message frequency varies. Msg and data rates may apply. Reply STOP to stop, HELP for help."
  - Marketing texts: "Yes, send me tips and offers by text from Limitless. Up to 4 msgs/month. Msg and data rates may apply. Reply STOP to stop, HELP for help."
  - Both end with links to Privacy Policy and Terms.
- The consent boxes are separate from any "I agree to the terms" acceptance.
- The business name in the consent text must match the A2P brand name Gav files later. Use "Limitless" for now. Flag: if he files as a sole proprietor under "Gavin Johnson", the consent text and legal pages must name "Limitless (Gavin Johnson)". Builder: put the name in one constant.
- Store with each lead: both consent values, timestamp, page URL and IP.

**Privacy policy must say:**
- What's collected from forms, chat, calls and analytics.
- "Mobile numbers and text opt-in data and consent are never shared with or sold to third parties or affiliates for marketing or promotional purposes." (word it close to this)
- Text program info: message frequency varies, msg and data rates may apply, STOP/HELP.
- Service providers in plain words, with no brand names that reveal the platform (e.g. "our CRM and texting provider").
- Contact: email, phone, mailing address.

**Terms must have a "Text messages" section:**
- Program name (Limitless updates), what messages are sent, frequency varies, msg and data rates, STOP to cancel, HELP for help, support email + phone, carriers aren't liable for delayed or undelivered messages, and a link to Privacy.
- Plus service terms that match the offer: monthly plans, no contract, 30-day money-back guarantee, the website as a one-time fee.

**Site-wide:** the same business name, phone, email and URLs everywhere. One privacy URL only (Twilio rejects two different policy links).

## 11. SEO
- Page titles + meta descriptions per page, targeting phrases like "Google reviews for roofers", "get more Google reviews", "rank higher on Google Maps", "home service marketing Peoria IL".
- Keep `sitemap.ts` and `robots.ts` in sync with the new pages. Add 301s for removed pages.
- Structured data: `ProfessionalService` / `LocalBusiness` for Limitless (service area Peoria / Central Illinois) and an `Offer` per plan. No fake `AggregateRating`.
- New OG/Twitter share text without "AI".

## 12. Approaches considered
1. **Hybrid (picked, C1):** edit the Next.js site, and send form leads to both email (existing) and the Limitless GHL sub-account. Keeps the look Gav wants, and leads land where texting and A2P will live.
2. Edit the Next.js site only: fastest, but leads stay in email and GHL never sees them. Rejected.
3. Rebuild in the GHL page builder: matches the 12-02 "move everything into GHL" plan, but loses the look, photo treatment and films Gav wants to keep. Rejected for now.

## 13. Left to the builder
- Exact headline wording within the copy rules (offer 2-3 options to Gav).
- How leads reach GHL. Preferred: a server-side Next.js API route calls GHL API v2 with a Private Integration Token stored in a Vercel env var (never in the browser). It upserts the contact, adds the tag, and creates the opportunity. Keep the Resend email as a backup. Location ID and pipeline/stage IDs: read them from the Limitless sub-account, don't guess.
- Component reuse, CSS, redirects mechanics, tests.

## 13b. Builder-check answers (settled by Alfred, Gav can overrule)
- **Who sends the texts the plans sell:** each client's own sub-account and number, after that client's own A2P approval (about 3 business days, ~$27.50, per the client launch kit). Limitless's own texting being off (A3) does not block selling Bronze or Silver. J.E. Ward proves the review texts work. FAQ "setup time" says: "Live in about a week. Phone carriers approve texting first."
- **If the GHL call fails,** the form still succeeds and the Resend email still goes. Log the GHL error.
- **Consent storage:** GHL contact (custom fields or tags: `sms-service-consent`, `sms-marketing-consent`, plus timestamp, page and IP) AND the lead email. No Prisma migration, no new DB.
- **GHL access:** Gav creates a Private Integration Token in the Limitless sub-account and saves it to the vault `_secrets/` plus Vercel env. Alfred reads the location, pipeline and stage IDs from GHL. Until the token exists, build behind a feature flag and verify the email path only.
- **Chat bubble:** fully canned answers. Delete the `/api/chat` model call and its env var. No Anthropic key exists anyway.
- **Claim endpoint:** reuse `/api/audit-lead` if its shape fits, otherwise replace it. Builder's call.
- **Brand name constant:** default "Limitless".

## 14. Verify before "done" (Gav's prove-it rule)
- `npm run build`, lint and the existing test suite all green. Add tests: no banned words (section 4) in rendered pages, every form submits with both consent boxes unchecked, consent values stored.
- Preview deploy on Vercel, then click through every page on a phone-size screen.
- Submit one real test lead and show it in GHL (contact, tag, opportunity) plus the email.
- **Production deploy only after Gav says yes.** Pushes need his OK too.

## 15. Open for Gav (blocks the pricing build)
- F1 (Gav, 2026-12-09): YES. Free website in Gold with the 3-month rule above.
- F2 (Gav, 2026-12-09): B. Sell 24/7 phone answering and online booking now, build them when a client buys. Risk noted: they must work inside the 30-day guarantee window.
- Design doc fully APPROVED by Gav 2026-12-09.
- Later, not blocking: the brand name for the A2P filing ("Limitless" vs "Limitless (Gavin Johnson)").
