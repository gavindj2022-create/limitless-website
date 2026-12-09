"use client";

import Link from "next/link";
import { SMS_CONSENT } from "@/lib/site-content";
import styles from "./SmsConsent.module.css";

export type SmsConsentValue = { service: boolean; marketing: boolean };

type Props = {
  value: SmsConsentValue;
  onChange: (value: SmsConsentValue) => void;
  idPrefix?: string;
  /** What the visitor still gets without checking a box, e.g. "your audit". */
  notNeededFor: string;
};

// Two separate, unchecked, optional boxes. Neither one is needed to submit the form.
export default function SmsConsent({ value, onChange, idPrefix = "consent", notNeededFor }: Props) {
  return (
    <fieldset className={styles.consent}>
      <legend>Text updates (optional)</legend>
      <div className={styles.row}>
        <input
          id={`${idPrefix}-service`}
          name="smsService"
          type="checkbox"
          checked={value.service}
          onChange={(event) => onChange({ ...value, service: event.target.checked })}
        />
        <label htmlFor={`${idPrefix}-service`}>{SMS_CONSENT.service}</label>
      </div>
      <div className={styles.row}>
        <input
          id={`${idPrefix}-marketing`}
          name="smsMarketing"
          type="checkbox"
          checked={value.marketing}
          onChange={(event) => onChange({ ...value, marketing: event.target.checked })}
        />
        <label htmlFor={`${idPrefix}-marketing`}>{SMS_CONSENT.marketing}</label>
      </div>
      <p className={styles.links}>
        Not needed to get {notNeededFor}. <Link href="/privacy">Privacy</Link> and <Link href="/terms">Terms</Link>.
      </p>
    </fieldset>
  );
}
