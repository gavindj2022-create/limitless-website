import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SocialLinks from "@/components/SocialLinks";
import CountUpValue from "@/components/CountUpValue";
import styles from "@/app/consulting.module.css";

export const metadata: Metadata = { title: "About Gavin | Limitless", description: "Meet Gavin Johnson, founder of Limitless. A Central Illinois business owner helping local trades get found on Google with more reviews.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return <>
    <a href="#main" className="skip">Skip to content</a><Nav />
    <main id="main" className={styles.pageMain}>
      <section className={styles.sectionSmall}><div className={`${styles.container} ${styles.aboutIntro}`}>
        <div className={styles.aboutPortrait}><Image src="/gav/gavin-johnson-hd.webp" alt="Gavin Johnson, founder of Limitless" fill sizes="(max-width: 640px) 100vw, 40vw" /></div>
        <div className={styles.aboutNote}><span className={styles.kicker}>About</span><h1>Hi, I’m Gavin.</h1><p>I graduated from Eureka College with a business degree. I started Limitless to help local trades get found on Google. Before we recommend any tool, we test it in our own rental business. Every audit is led by me personally.</p><span className={styles.signature}>Gavin Johnson · Founder, Limitless · Central Illinois</span></div>
      </div></section>
      <section className={`${styles.section} ${styles.darkBand}`} aria-labelledby="why-it-matters"><div className={styles.container}><span className={styles.kicker}>Why it matters</span><h2 id="why-it-matters">The gap is real.</h2><div className={styles.statGrid}>
        <div className={styles.stat}><CountUpValue end={62} suffix="%" /><span>Of small-business calls go unanswered.</span><span className={styles.source}>411 Locals, 2024 (answering-service company)</span></div>
        <div className={styles.stat}><CountUpValue end={85} suffix="%" /><span>Of voicemail callers never call back.</span><span className={styles.source}>411 Locals, 2024 (answering-service company)</span></div>
        <div className={styles.stat}><CountUpValue end={21} suffix="×" /><span>More likely to qualify a lead when replying within 5 minutes.</span><span className={styles.source}>MIT / InsideSales, 2007</span></div>
      </div></div></section>
      <section className={`${styles.section} ${styles.contact}`}><div className={`${styles.container} ${styles.contactGrid}`}><div><span className={styles.kicker}>Contact</span><h2>Let’s talk.</h2><p>Every audit starts with Gavin.</p></div><div className={styles.contactDetails}><Link href="/book" className={styles.pill}>Book a free audit</Link><a href="mailto:limitlessgav@gmail.com">limitlessgav@gmail.com</a><SocialLinks /><Link href="/" className={styles.backHome}>Back to home</Link></div></div></section>
    </main><Footer />
  </>;
}
