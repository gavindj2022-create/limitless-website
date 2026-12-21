"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "@/app/consulting.module.css";

const NAV_LINKS: { label: string; short?: string; href: string }[] = [
  { label: "Google Review Agent", short: "Reviews", href: "/reviews" },
  { label: "Our work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  // Soft backdrop only after scrolling, so page text never shows between the pills
  // but the home photo stays clean at the top.
  useEffect(() => {
    // Home starts on a dark photo, so wait until it has scrolled past.
    const onScroll = () => setScrolled(window.scrollY > (pathname === "/" ? window.innerHeight - 140 : 12));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header className={styles.siteHeader} data-scrolled={scrolled ? "1" : "0"}>
      <div className={styles.navRow}>
        <Link href="/" className={styles.navBrand} aria-label="Limitless home">
          <span className={styles.navMark}><Image src="/brand/mark-white.webp" alt="" width={319} height={152} unoptimized /></span>
          <span className={styles.brandWords}><strong>Limitless</strong><small>Business Made Simple</small></span>
        </Link>
        <nav className={styles.navTabs} aria-label="Main navigation">
          {NAV_LINKS.map(({ href, label }) => (
            <Link key={href} href={href} className={pathname === href ? styles.navActive : undefined} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <Link href="/book" className={`${styles.pill} ${styles.navBook} ${pathname === "/book" ? styles.bookActive : ""}`} aria-current={pathname === "/book" ? "page" : undefined}>Free audit</Link>
      </div>
      <nav className={styles.mobileTabs} aria-label="Main navigation, mobile">
        {NAV_LINKS.map(({ href, label, short }) => (
          <Link key={href} href={href} className={pathname === href ? styles.navActive : undefined} aria-current={pathname === href ? "page" : undefined}>{short ?? label}</Link>
        ))}
      </nav>
      <Link href="/book" className={styles.mobileSticky}>Free audit</Link>
    </header>
  );
}
