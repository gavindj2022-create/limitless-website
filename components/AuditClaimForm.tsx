"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "@/app/consulting.module.css";
import SmsConsent, { type SmsConsentValue } from "@/components/SmsConsent";
import { toE164 } from "@/lib/phone";
import { AUDIT_TRADES, CONTACT } from "@/lib/site-content";

type Field = "name" | "business" | "phone" | "email" | "listing" | "trade";
type Issues = Partial<Record<Field, string[]>>;

const EMPTY = { name: "", business: "", phone: "", email: "", listing: "", trade: "", website: "" };

export default function AuditClaimForm() {
  const [values, setValues] = useState(EMPTY);
  const [consent, setConsent] = useState<SmsConsentValue>({ service: false, marketing: false });
  const [issues, setIssues] = useState<Issues>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const set = (key: keyof typeof EMPTY, value: string) => setValues((current) => ({ ...current, [key]: value }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const local: Issues = {};
    if (!values.name.trim()) local.name = ["Name is required"];
    if (!values.business.trim()) local.business = ["Business name is required"];
    if (!toE164(values.phone)) local.phone = ["Enter a 10-digit phone number"];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) local.email = ["Enter a valid email address"];
    if (!values.trade) local.trade = ["Pick your trade"];
    if (Object.keys(local).length) {
      setIssues(local);
      setStatus("error");
      setError("Please fix the highlighted fields.");
      document.getElementById(`audit-${Object.keys(local)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    setIssues({});
    setError("");
    try {
      const response = await fetch("/api/audit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          smsService: consent.service,
          smsMarketing: consent.marketing,
          page: "/book",
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (result.issues) {
          setIssues(result.issues as Issues);
          throw new Error("Please fix the highlighted fields.");
        }
        throw new Error(result.error || "Your request could not be sent. Please try again.");
      }
      setStatus("sent");
      setValues(EMPTY);
      setConsent({ service: false, marketing: false });
    } catch (cause) {
      setStatus("error");
      setError(cause instanceof Error ? cause.message : "Your request could not be sent. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className={styles.formSuccess} role="status">
        <h2>Got it.</h2>
        <p>We will send your audit soon. Want it sooner? Pick a time.</p>
        <a className={styles.pill} href={CONTACT.calendarUrl} target="_blank" rel="noopener noreferrer">Open the calendar</a>
      </div>
    );
  }

  const text = (key: Field, label: string, type = "text", autoComplete?: string, max = 200) => (
    <div className={styles.formField}>
      <label htmlFor={`audit-${key}`}>{label}</label>
      <input
        id={`audit-${key}`}
        name={key}
        type={type}
        autoComplete={autoComplete}
        maxLength={max}
        value={values[key]}
        aria-invalid={Boolean(issues[key])}
        aria-describedby={issues[key] ? `audit-${key}-error` : undefined}
        onChange={(event) => set(key, event.target.value)}
      />
      {issues[key] && <p id={`audit-${key}-error`} className={styles.fieldError}>{issues[key]?.[0]}</p>}
    </div>
  );

  return (
    <form className={styles.leadForm} onSubmit={submit} noValidate>
      {text("name", "Your name", "text", "name")}
      {text("business", "Business name", "text", "organization")}
      {text("phone", "Phone", "tel", "tel", 40)}
      {text("email", "Email", "email", "email")}
      {text("listing", "Google listing link (optional)", "url", "off", 300)}
      <div className={styles.formField}>
        <label htmlFor="audit-trade">Your trade</label>
        <select id="audit-trade" name="trade" value={values.trade} onChange={(event) => set("trade", event.target.value)} aria-invalid={Boolean(issues.trade)} aria-describedby={issues.trade ? "audit-trade-error" : undefined}>
          <option value="" disabled>Pick your trade</option>
          {AUDIT_TRADES.map((trade) => <option key={trade}>{trade}</option>)}
        </select>
        {issues.trade && <p id="audit-trade-error" className={styles.fieldError}>{issues.trade[0]}</p>}
      </div>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="audit-website">Website</label>
        <input id="audit-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => set("website", event.target.value)} />
      </div>
      <SmsConsent value={consent} onChange={setConsent} idPrefix="audit-consent" notNeededFor="your audit" />
      {status === "error" && <p className={styles.formError} role="alert">{error}</p>}
      <button className={styles.pill} type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Get my free audit"}</button>
      <p className={styles.formNote}>Goes straight to Gavin.</p>
      <p className={styles.privacyNote}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="5" y="10" width="14" height="10" rx="2" />
          <path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" />
        </svg>
        <span>Your info stays private. <Link href="/privacy">Privacy</Link></span>
      </p>
    </form>
  );
}
