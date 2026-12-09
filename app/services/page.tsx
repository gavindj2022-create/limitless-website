import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Plans from "@/components/Plans";
import styles from "@/app/consulting.module.css";

export const metadata: Metadata = {
  title: "Services for trades | Limitless",
  description: "Add-ons for trades: a website, texts to missed callers, calls answered day and night, and a chat box.",
  alternates: { canonical: "/services" },
};

const SERVICES = [
  { title: "Websites", bullets: ["Built for trades", "Fast on phones", "Clear call button"] },
  { title: "Missed call? We text back", bullets: ["Text sent in seconds", "Keeps the customer close"] },
  { title: "Phone answered day and night", bullets: ["Every call picked up", "Details sent to you"] },
  { title: "Chat box on your website", bullets: ["Answers common questions", "Collects name and number"] },
];

export default function ServicesPage() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main" className={styles.pageMain}>
        <section className={styles.sectionSmall}>
          <div className={styles.container}>
            <div className={styles.pageHead}>
              <span className={styles.kicker}>Services</span>
              <h1>More ways to win the job</h1>
              <p>Add these to your reviews.</p>
            </div>
            <div className={styles.plainBlocks}>
              {SERVICES.map((s) => (
                <article key={s.title}>
                  <h2>{s.title}</h2>
                  <ul>
                    {s.bullets.map((b) => (<li key={b}>{b}</li>))}
                  </ul>
                </article>
              ))}
            </div>
            <div className={styles.actions}>
              <Link href="/book" className={styles.pill}>Get my free 17-point audit</Link>
            </div>
          </div>
        </section>
        <Plans />
      </main>
      <Footer />
    </>
  );
}
