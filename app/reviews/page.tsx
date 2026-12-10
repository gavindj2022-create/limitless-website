import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Plans from "@/components/Plans";
import GoogleReviewShowcase from "@/components/GoogleReviewShowcase";
import styles from "@/app/consulting.module.css";

export const metadata: Metadata = {
  title: "The Google Review Agent | Limitless",
  description: "We text your customers after every job. More Google reviews for trades means higher on Google Maps and more calls.",
  alternates: { canonical: "/reviews" },
};

const STEPS = [
  "Job done.",
  "We text: how was it?",
  "Everyone gets your link.",
  "Unhappy? You hear first.",
  "You fix it. Link still goes.",
  "Taps tracked. Reminders stop.",
];

export default function ReviewsPage() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main" className={styles.pageMain}>
        <section className={styles.sectionSmall}>
          <div className={styles.container}>
            <div className={styles.reviewHero}>
              <div className={styles.pageHead}>
                <span className={styles.kicker}>Reviews for trades</span>
                <h1>The Google Review Agent</h1>
                <p>Every customer gets your review link. More 5-star reviews means more calls from Google.</p>
                <div className={styles.actions}>
                  <Link href="/book" className={styles.pill}>Get my free audit</Link>
                </div>
              </div>
              <GoogleReviewShowcase />
            </div>
          </div>
        </section>

        <section className={styles.choiceSection} aria-labelledby="steps-title">
          <div className={styles.container}>
            <span className={styles.kicker}>How it works</span>
            <h2 id="steps-title">Six simple steps.</h2>
            <ol className={`${styles.choiceList} ${styles.choiceListThree}`}>
              {STEPS.map((step) => (
                <li key={step} className={styles.choiceItem}><h3>{step}</h3></li>
              ))}
            </ol>
            <p>Unhappy? You hear first, so you can fix it. The link still goes out.</p>
          </div>
        </section>

        <section className={styles.sectionSmall} aria-labelledby="why-title">
          <div className={styles.narrow}>
            <span className={styles.kicker}>Why it matters</span>
            <h2 id="why-title">More reviews = higher on Google Maps = more calls.</h2>
          </div>
        </section>

        <Plans />

        <section className={`${styles.section} ${styles.endCta}`}>
          <div className={styles.container}>
            <h2>See what we would fix first.</h2>
            <div className={styles.actions}>
              <Link href="/book" className={styles.pill}>Get my free audit</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
