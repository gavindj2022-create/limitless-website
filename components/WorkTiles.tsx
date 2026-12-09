"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import styles from "@/app/consulting.module.css";
import BuildLoop, { type BuildKind } from "@/components/BuildLoops";

// Opens the "Questions?" bubble. Kept under this name so other pages that import it keep working.
export function AskBellaButton({ children, className, prompt }: { children: ReactNode; className?: string; prompt?: string }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new CustomEvent("chat:open", { detail: prompt ? { prompt } : undefined }))}>{children}</button>;
}

function Loop({ kind }: { kind: BuildKind }) {
  return <BuildLoop kind={kind} />;
}

export default function WorkTiles() {
  return (
    <div className={styles.workGrid}>
      <a className={styles.workTile} href="https://jewardllc.com" target="_blank" rel="noopener noreferrer"><Loop kind="site" /><span className={styles.tileLabel}>Live client</span><strong>J.E. Ward</strong><span>A junk removal company near Peoria. Their website and Google review texts are ours.</span><span className={styles.tileGlyph} aria-hidden="true">↗</span></a>
      <Link className={styles.workTile} href="/reviews"><Loop kind="inbox" /><span className={styles.tileLabel}>Our main service</span><strong>Google Review Agent</strong><span>We text your customers after every job.</span><span className={styles.tileGlyph} aria-hidden="true">→</span></Link>
      <a className={styles.workTile} href="https://limitless-demo-websites.pages.dev" target="_blank" rel="noopener noreferrer"><Loop kind="gallery" /><span className={styles.tileLabel}>Gallery</span><strong>Demo sites</strong><span>See different ways a site can work.</span><span className={styles.tileGlyph} aria-hidden="true">↗</span></a>
    </div>
  );
}
