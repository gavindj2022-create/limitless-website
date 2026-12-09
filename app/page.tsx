import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SocialLinks from "@/components/SocialLinks";
import Chapter from "@/components/experience/Chapter";
import DotCloud from "@/components/experience/DotCloud";
import { contact } from "@/content/contact";
import styles from "./consulting.module.css";

export const metadata: Metadata = {
  title: "Limitless | More Google reviews for local trades",
  description: "We text your customers after every job. They leave Google reviews. You show up higher on Google Maps.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main" className={styles.homeMain}>
        <section className={`${styles.hero} ${styles.founderHero}`} aria-labelledby="hero-title">
          <Image
            src="/consulting/hero-city-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className={styles.heroCityBg}
          />
          <div className={styles.founderStage}>
            <Image
              src="/consulting/gav-founder-city.webp"
              alt="Gavin Johnson, founder of Limitless"
              fill
              priority
              sizes="(max-width: 767px) 70vw, 45vw"
              className={styles.founderPhoto}
            />
          </div>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>Google Review Agent</span>
              <h1 id="hero-title">More 5-star reviews. More calls from Google.</h1>
              <p>We text your customers after every job. They leave Google reviews. You show up higher on Google Maps.</p>
              <div className={styles.actions}>
                <Link href="/book" className={styles.lightPill}>Get my free 17-point audit</Link>
                <Link href="/reviews#plans" className={styles.outlinePill}>See the plans</Link>
              </div>
              <p>Live now for J.E. Ward, a junk removal company near Peoria.</p>
            </div>
          </div>
          <div className={styles.dotCorner} data-dotcloud-zone><DotCloud /></div>
        </section>

        <section className={styles.choiceSection} aria-labelledby="how-title">
          <div className={styles.container}>
            <span className={styles.kicker}>How it works</span>
            <h2 id="how-title">Four steps. No extra work.</h2>
            <div className={styles.choiceList}>
              <div className={styles.choiceItem}><h3>Job done</h3></div>
              <div className={styles.choiceItem}><h3>We text them</h3></div>
              <div className={styles.choiceItem}><h3>Review goes up</h3></div>
              <div className={styles.choiceItem}><h3>You rank higher</h3><Link href="/services" className={styles.pill}>See services →</Link></div>
            </div>
          </div>
        </section>

        <Chapter film="/media/dawn" poster="/media/dawn-poster-v2.jpg" className="xp-dawn" scrim="center">
          <div className={styles.dawnCopy}>
            <span className="xp-kicker">7:00 AM · YOUR PHONE</span>
            <h2>Wake up to new reviews.</h2>
            <p className="lead">Your phone fills with 5-stars while you work.</p>
            <div className={styles.actions}>
              <Link href="/book" className={styles.lightPill}>Get my free 17-point audit</Link>
              <Link href="/reviews#plans" className={styles.outlinePill}>See the plans</Link>
            </div>
          </div>
        </Chapter>

        <section id="contact" className={`${styles.section} ${styles.contact}`} aria-labelledby="contact-title">
          <div className={`${styles.container} ${styles.contactGrid}`}>
            <div><span className={styles.kicker}>Contact</span><h2 id="contact-title">Let’s talk.</h2><p>Book your free audit. We will show you what to fix first.</p></div>
            <div className={styles.contactDetails}>
              <div className={styles.actions}><Link href="/book" className={styles.pill}>Get my free 17-point audit</Link></div>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={contact.phone.href}>Call us: {contact.phone.display}</a>
              <SocialLinks />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
