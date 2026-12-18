import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { CONTACT } from "@/lib/site-content";
import styles from "@/app/consulting.module.css";

const TITLE = "Tree Service Google Reviews | Limitless";
const DESCRIPTION =
  "More Google reviews for tree services in Peoria and Central Illinois. We text your customers after each job. Get a free review audit.";
const PAGE_URL = "https://golimitlessagi.com/tree-services";
const CTA = "Get a free review audit";
const SHARE_ALT = "Limitless: Your Business Made Simple.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tree-services" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/tree-services",
    siteName: "Limitless",
    type: "website",
    // Page-level openGraph replaces the layout's wholesale (shallow merge), so the
    // root share image routes are named here to keep them.
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SHARE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/twitter-image", width: 1200, height: 630, alt: SHARE_ALT }],
  },
};

// Service schema tied to the business node in app/layout.tsx. No ratings, no prices.
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Google reviews for tree services",
  serviceType: "Google review requests by text",
  description: DESCRIPTION,
  url: PAGE_URL,
  provider: { "@id": "https://golimitlessagi.com/#business" },
  areaServed: { "@type": "AdministrativeArea", name: "Central Illinois" },
  audience: { "@type": "BusinessAudience", name: "Tree service owners" },
};

const STEPS = [
  { title: "Job done. You tap one button.", body: "You mark the job finished in the app." },
  { title: "Your customer gets a friendly text.", body: "It asks how the job went." },
  { title: "Every customer gets your review link.", body: "One tap and they are on your Google review page." },
  { title: "Unhappy? You hear first.", body: "You get an alert. You call them and make it right. The link still goes out." },
];

const YOUR_PART = ["Finish the job.", "Tap one button.", "Check it all on your phone."];

const FAQ = [
  {
    q: "Is this against Google's rules?",
    a: "No. We ask every customer. We never buy reviews. We never fake reviews. We never pick who gets asked. If a customer is unhappy, you hear first so you can fix it. The link still goes out.",
  },
  {
    q: "Do I need new software?",
    a: "You use one app on your phone to mark jobs finished and see results. We set up the texting for you.",
  },
  {
    q: "How long does setup take?",
    a: "We do not have a set number to promise yet. On your free audit call, we tell you what to expect for your shop.",
  },
];

function AuditButton() {
  return (
    <a href={CONTACT.calendarUrl} className={styles.pill} target="_blank" rel="noopener noreferrer">
      {CTA}
    </a>
  );
}

export default function TreeServicesPage() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main" className={styles.pageMain}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }}
        />

        <section className={styles.sectionSmall} aria-labelledby="tree-hero-title">
          <div className={styles.container}>
            <div className={styles.pageHead}>
              <span className={styles.kicker}>For tree service owners</span>
              <h1 id="tree-hero-title">Losing tree jobs to crews with more Google stars?</h1>
              <p>
                Homeowners check Google before they call about a big removal. We help your happy customers leave
                the review, so you are not the crew they skip.
              </p>
              <div className={styles.actions}>
                <AuditButton />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.sectionSmall} aria-labelledby="tree-problem-title">
          <div className={`${styles.narrow} ${styles.plainBlocks}`}>
            <span className={styles.kicker}>The problem</span>
            <h2 id="tree-problem-title">Good work. Not enough stars.</h2>
            <p>You finish the job. The customer is happy. They shake your hand.</p>
            <p>Then they forget. Nobody leaves a review.</p>
            <p>
              Meanwhile, a homeowner has a big oak to take down. They open Google. They look at the stars and the
              review count. Then they call the crew that looks safest.
            </p>
            <p>If another crew has more reviews, that crew gets the call. Even if you do better work.</p>
            <p><strong>The fix is simple. Ask every customer, every time. That is hard to do when you are running a saw.</strong></p>
          </div>
        </section>

        <section className={styles.choiceSection} aria-labelledby="tree-steps-title">
          <div className={styles.container}>
            <span className={styles.kicker}>How it works</span>
            <h2 id="tree-steps-title">The Review Engine. Four steps.</h2>
            <ol className={styles.choiceList}>
              {STEPS.map((step) => (
                <li key={step.title} className={styles.choiceItem}>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <p style={{ marginTop: 36 }}>Reminders stop as soon as a customer taps the link. No nagging.</p>
            <div className={styles.plainBlocks} style={{ marginTop: 40 }}>
              <article>
                <h3>Missed call? We text back.</h3>
                <p>
                  You cannot answer when you are up in a tree. Some plans also text back the callers you miss, so
                  they do not call the next crew on the list. <Link href="/reviews#plans" className={styles.textButton}>See the plans</Link>
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.sectionSmall} aria-labelledby="tree-part-title">
          <div className={styles.container}>
            <span className={styles.kicker}>What you do</span>
            <h2 id="tree-part-title" style={{ marginBottom: 32 }}>Your part takes seconds.</h2>
            <ol className={styles.ruleRows}>
              {YOUR_PART.map((item, i) => (
                <li key={item} className={styles.ruleRow}>
                  <span className={styles.ruleNumber}>0{i + 1}</span>
                  <h3 style={{ fontSize: "clamp(28px, 3.4vw, 46px)" }}>{item}</h3>
                </li>
              ))}
            </ol>
            <p style={{ marginTop: 28, fontSize: 18 }}>That is it. We run the rest.</p>
          </div>
        </section>

        <section className={`${styles.section} ${styles.endCta}`} aria-labelledby="tree-audit-title">
          <div className={styles.narrow}>
            <span className={styles.kicker}>Free review audit</span>
            <h2 id="tree-audit-title">See the gap before you spend a dime.</h2>
            <p style={{ marginTop: 20 }}>
              We look at your Google reviews. We look at your top local tree competitors. Then we show you the gap,
              side by side.
            </p>
            <p style={{ marginTop: 12 }}>You see where you stand. You decide what to do next.</p>
            <div className={styles.actions}>
              <AuditButton />
            </div>
          </div>
        </section>

        <section className={styles.sectionSmall} aria-labelledby="tree-faq-title">
          <div className={styles.narrow}>
            <span className={styles.kicker}>FAQ</span>
            <h2 id="tree-faq-title" style={{ marginBottom: 32 }}>Plain answers.</h2>
            <div className={styles.faqList}>
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
              <details>
                <summary>What does it cost?</summary>
                <p>
                  See the plans on our <Link href="/reviews#plans" className={styles.textButton}>Reviews page</Link>.
                  The audit is free.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.endCta}`} aria-labelledby="tree-end-title">
          <div className={styles.container}>
            <h2 id="tree-end-title">See where your reviews stand.</h2>
            <p style={{ marginTop: 16 }}>Free. No contract. Based in Metamora, serving Peoria and Central Illinois.</p>
            <div className={styles.actions}>
              <AuditButton />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
