import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AuditClaimForm from "@/components/AuditClaimForm";
import { CONTACT } from "@/lib/site-content";
import styles from "@/app/consulting.module.css";


export const metadata: Metadata = {
  title: "Get your free audit | Limitless",
  description: "We check your Google reviews, missed calls and website. Then we go over it together in 15 minutes.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main" className={styles.pageMain}>
        <section className={styles.sectionSmall}>
          <div className={`${styles.narrow} ${styles.bookColumn}`}>
            <div className={styles.bookBanner}>
              <Image
                src="/consulting/book-banner-planning-table-v2.webp"
                alt="Planning table with a notebook, laptop, and coffee"
                fill
                sizes="(max-width: 760px) 100vw, 760px"
                preload
                quality={90}
              />
            </div>
            <div className={`${styles.pageHead} ${styles.pageHeadCentered}`}>
              <span className={styles.kicker}>Free audit</span>
              <h1>Get your free audit</h1>
              <p>We check 17 things that bring you calls. Then we go over it together in 15 minutes.</p>
              <ul className={styles.auditList}>
                <li>Do missed callers get a text back?</li>
                <li>Can customers text your business number?</li>
                <li>How many Google reviews do you have, and do you reply?</li>
                <li>Does your website turn visitors into calls?</li>
              </ul>
            </div>
            <AuditClaimForm />
            <p className={styles.calendarLink}>
              Prefer to pick a time?{" "}
              <a href={CONTACT.calendarUrl} target="_blank" rel="noopener noreferrer">Open the calendar</a>
            </p>
            <Link href="/" className={styles.backHome}>Back to home</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
