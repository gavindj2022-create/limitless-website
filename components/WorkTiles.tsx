"use client";

import Link from "next/link";
import styles from "@/app/consulting.module.css";
import BuildLoop, { type BuildKind } from "@/components/BuildLoops";

function Loop({ kind }: { kind: BuildKind }) {
  return <BuildLoop kind={kind} />;
}

export default function WorkTiles() {
  return (
    <div className={styles.workGrid}>
      <a className={styles.workTile} href="https://jewardllc.com" target="_blank" rel="noopener noreferrer"><Loop kind="site" /><span className={styles.tileLabel}>Website we built</span><strong>J.E. Ward</strong><span>A junk removal company near Peoria. We built their website and run their Google review texts.</span><span className={styles.tileGlyph} aria-hidden="true">↗</span></a>
      <Link className={styles.workTile} href="/reviews"><Loop kind="stars" /><span className={styles.tileLabel}>Our main service</span><strong>Google Review Agent</strong><span>We text your customers after every job and ask for a Google review.</span><span className={styles.tileGlyph} aria-hidden="true">→</span></Link>
      <Link className={styles.workTile} href="/faq#textback"><Loop kind="textback" /><span className={styles.tileLabel}>Never lose a lead</span><strong>Missed call? We text back</strong><span>When a caller hangs up, they get a friendly text in seconds. The job stays with you.</span><span className={styles.tileGlyph} aria-hidden="true">→</span></Link>
      <Link className={styles.workTile} href="/faq#phone"><Loop kind="bella" /><span className={styles.tileLabel}>Phone answered 24/7</span><strong>Bella answers your phone</strong><span>She picks up day and night, takes the details, and sends them to you.</span><span className={styles.tileGlyph} aria-hidden="true">→</span></Link>
      <Link className={styles.workTile} href="/faq#inbox"><Loop kind="build" /><span className={styles.tileLabel}>Stay organized</span><strong>Every lead in one inbox</strong><span>Calls, texts and web forms land in one place, with follow-ups sent for you.</span><span className={styles.tileGlyph} aria-hidden="true">→</span></Link>
      <Link className={styles.workTile} href="/book"><Loop kind="gallery" /><span className={styles.tileLabel}>Start here</span><strong>Free audit</strong><span>We check your reviews, missed calls and website. Then we show you what to fix first.</span><span className={styles.tileGlyph} aria-hidden="true">→</span></Link>
    </div>
  );
}
