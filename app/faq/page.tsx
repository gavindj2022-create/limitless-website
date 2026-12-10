import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FaqAsk from "@/components/FaqAsk";
import { faqItems, bellaExtraItems } from "@/content/faq";
import FaqHashOpen from "@/components/FaqHashOpen";

// Service questions the Our work tiles link to (/faq#textback and so on).
const SERVICE_IDS = ["textback", "phone", "inbox", "chatbox", "website"];
const serviceItems = SERVICE_IDS.map((id) => bellaExtraItems.find((item) => item.id === id)!);
const pageItems = [...faqItems, ...serviceItems];
import styles from "@/app/consulting.module.css";

export const metadata: Metadata = {
  title: "FAQ | Google reviews for local trades | Limitless",
  description: "Plain answers about Google reviews for local trades: what your customer gets, cost, contract, and how fast setup is.",
  alternates: { canonical: "/faq" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: pageItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main" className={styles.pageMain}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
        />
        <section className={styles.sectionSmall}>
          <div className={styles.narrow}>
            <div className={`${styles.pageHead} ${styles.pageHeadCentered}`}>
              <span className={styles.kicker}>FAQ</span>
              <h1>Plain answers.</h1>
            </div>
            <div className={styles.faqAsk}><FaqAsk /></div>
            <div className={styles.faqList}>
              {pageItems.map((item) => (
                <details key={item.id} id={item.id}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
            <FaqHashOpen />
          </div>
        </section>
        <section className={`${styles.section} ${styles.endCta}`}>
          <div className={styles.container}>
            <h2>Still have a question? Let&apos;s talk.</h2>
            <div className={styles.actions}>
              <Link href="/book" className={styles.pill}>Book a free audit</Link>
            </div>
            <Link href="/" className={styles.backHome}>Back to home</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
