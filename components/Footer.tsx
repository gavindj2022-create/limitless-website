import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import styles from "@/app/consulting.module.css";
import { contact } from "@/content/contact";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerIntro}>
          <Link href="/" className={styles.footerName}>∞ Limitless</Link>
          <p>Business Made Simple</p>
          <p>
            {contact.address.cityLine}
            <br />
            <a href={contact.phone.href}>{contact.phone.display}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <SocialLinks />
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            <li><Link href="/reviews">Google Review Agent</Link></li>
            <li><Link href="/reviews#plans">Plans</Link></li>
            <li><Link href="/book">Free audit</Link></li>
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><Link href="/work">Our work</Link></li>
            <li><Link href="/about">About Gavin</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h2>Legal</h2>
          <ul>
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
            <li><Link href="/sms-terms">Text terms</Link></li>
            <li><Link href="/results-disclaimer">Results disclaimer</Link></li>
            <li><Link href="/data-protection">Data protection</Link></li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}><span>Central Illinois · Available online anywhere</span><span>Not affiliated with Google</span></div>
      <div className={styles.footerWordmark} aria-hidden="true">LIMITLESS</div>
    </footer>
  );
}
