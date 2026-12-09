import { Resend } from "resend";
import { auditClaimAutoreplyEmail, auditClaimNotificationEmail, callbackNotificationEmail } from "./email-templates.ts";
import { syncLeadToGhl, type GhlLead } from "./ghl.ts";
import { logLeadToSheet, type SheetLead } from "./sheet-log.ts";
import { CONTACT } from "./site-content.ts";
import { auditClaimSchema, callbackSchema, type AuditClaim, type CallbackRequest } from "./validation.ts";

export type CaptureMeta = { ip: string; at: string };
export type CaptureResult = { accepted: boolean; ghl: boolean };
export type CaptureDeps = {
  sendEmail?: (claim: AuditClaim, meta: CaptureMeta) => Promise<boolean>;
  sync?: typeof syncLeadToGhl;
};

async function sendAuditEmails(claim: AuditClaim, meta: CaptureMeta): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const from = process.env.EMAIL_FROM || "Limitless <onboarding@resend.dev>";
  const owner = process.env.LEAD_NOTIFY_EMAIL || CONTACT.email;
  const resend = new Resend(key);
  const response = await resend.emails.send({
    from,
    to: owner,
    // Hitting Reply on the alert goes straight to the lead.
    replyTo: claim.email,
    subject: "New free 17-point audit request",
    html: auditClaimNotificationEmail(claim, meta),
    text: [
      "New free 17-point audit request",
      `Name: ${claim.name}`,
      `Business: ${claim.business}`,
      `Trade: ${claim.trade}`,
      `Email: ${claim.email}`,
      `Phone: ${claim.phone}`,
      `Listing: ${claim.listing || "Not provided"}`,
      `Page: ${claim.page}`,
      `Service texts: ${claim.smsService ? "Yes" : "No"}`,
      `Marketing texts: ${claim.smsMarketing ? "Yes" : "No"}`,
      `Time: ${meta.at}`,
      `IP: ${meta.ip}`,
    ].join("\n"),
  });
  const accepted = !response.error && Boolean(response.data?.id);
  if (accepted && process.env.LEAD_AUTOREPLY === "on") {
    try {
      await resend.emails.send({
        from,
        to: claim.email,
        subject: "We got your request",
        html: auditClaimAutoreplyEmail(claim.name, CONTACT.calendarUrl),
        text: `Got it, ${claim.name}. Gavin will check your business on 17 points, then call you to go over it. Pick a time: ${CONTACT.calendarUrl}`,
      });
    } catch {
      // Visitor email is best-effort; the owner alert already went out.
    }
  }
  return accepted;
}

type Sync = typeof syncLeadToGhl;

/** Shared rule: accepted when the owner email OR the GHL sync works. Never throws. */
async function captureLead(tasks: {
  email: () => Promise<boolean>;
  ghlLead: GhlLead;
  sync: Sync;
  sheet?: SheetLead;
}): Promise<CaptureResult> {
  const emailTask = (async () => {
    try {
      return await tasks.email();
    } catch {
      return false;
    }
  })();
  const ghlTask = (async () => {
    try {
      const result = await tasks.sync(tasks.ghlLead);
      if (!result.ok && !result.skipped) {
        // Error text only. The token never appears in it.
        console.error("GHL sync failed:", result.error ?? "unknown error");
      }
      return result.ok === true;
    } catch {
      return false;
    }
  })();
  const [emailed, ghl] = await Promise.all([emailTask, ghlTask]);

  if (emailed && tasks.sheet) {
    // Backup row. Awaited (3s timeout inside) so a serverless freeze cannot drop it.
    try {
      await logLeadToSheet(tasks.sheet);
    } catch {
      // Never changes the outcome.
    }
  }
  return { accepted: emailed || ghl, ghl };
}

export function captureAuditClaim(
  claim: AuditClaim,
  meta: CaptureMeta,
  deps: CaptureDeps = {},
): Promise<CaptureResult> {
  const sendEmail = deps.sendEmail ?? sendAuditEmails;
  return captureLead({
    email: () => sendEmail(claim, meta),
    sync: deps.sync ?? syncLeadToGhl,
    ghlLead: {
      name: claim.name,
      email: claim.email,
      phone: claim.phone,
      business: claim.business,
      tags: ["audit-claim", `trade-${claim.trade.toLowerCase().replace(/\s+/g, "-")}`],
      note: `Free 17-point audit request. Trade: ${claim.trade}. Listing: ${claim.listing || "Not provided"}`,
      consent: { service: claim.smsService, marketing: claim.smsMarketing, at: meta.at, page: claim.page, ip: meta.ip },
      opportunity: true,
    },
    sheet: {
      source: "Website audit claim",
      name: claim.name,
      email: claim.email,
      phone: claim.phone,
      business: claim.business,
      summary: `Trade: ${claim.trade}. Listing: ${claim.listing || "Not provided"}`,
      page: claim.page,
    },
  });
}

async function sendCallbackEmail(request: CallbackRequest, meta: CaptureMeta): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const resend = new Resend(key);
  const sent = await resend.emails.send({
    from: process.env.EMAIL_FROM || "Limitless <onboarding@resend.dev>",
    to: process.env.LEAD_NOTIFY_EMAIL || CONTACT.email,
    subject: `Call back: ${request.name} (${request.bestTime})`,
    text: [
      "Call back request from /gavin",
      `Name: ${request.name}`,
      `Phone: ${request.phone}`,
      `Best time: ${request.bestTime}`,
      "Page: /gavin",
      `Service texts: ${request.smsService ? "Yes" : "No"}`,
      `Marketing texts: ${request.smsMarketing ? "Yes" : "No"}`,
      `Time: ${meta.at}`,
      `IP: ${meta.ip}`,
    ].join("\n"),
    html: callbackNotificationEmail(request, meta),
  });
  return !sent.error;
}

export function captureCallback(
  request: CallbackRequest,
  meta: CaptureMeta,
  deps: { sendEmail?: (request: CallbackRequest, meta: CaptureMeta) => Promise<boolean>; sync?: Sync } = {},
): Promise<CaptureResult> {
  const sendEmail = deps.sendEmail ?? sendCallbackEmail;
  return captureLead({
    email: () => sendEmail(request, meta),
    sync: deps.sync ?? syncLeadToGhl,
    ghlLead: {
      name: request.name,
      phone: request.phone,
      tags: ["callback-request"],
      note: `Call back request. Best time: ${request.bestTime}`,
      consent: { service: request.smsService, marketing: request.smsMarketing, at: meta.at, page: "/gavin", ip: meta.ip },
      opportunity: false,
    },
  });
}

export type AuditClaimOutcome =
  | { kind: "invalid"; issues: Record<string, string[] | undefined> }
  | { kind: "discarded" }
  | { kind: "rejected" }
  | { kind: "ok"; ghl: boolean };

/** Parse, drop bot posts (honeypot) before any send or sync, then capture. */
export async function handleAuditClaim(
  body: unknown,
  meta: CaptureMeta,
  deps: CaptureDeps = {},
): Promise<AuditClaimOutcome> {
  const parsed = auditClaimSchema.safeParse(body);
  if (!parsed.success) return { kind: "invalid", issues: parsed.error.flatten().fieldErrors };
  if (parsed.data.website) return { kind: "discarded" };
  const result = await captureAuditClaim(parsed.data, meta, deps);
  return result.accepted ? { kind: "ok", ghl: result.ghl } : { kind: "rejected" };
}

export type CallbackOutcome =
  | { kind: "invalid" }
  | { kind: "discarded" }
  | { kind: "rejected" }
  | { kind: "ok"; ghl: boolean };

export async function handleCallback(
  body: unknown,
  meta: CaptureMeta,
  deps: Parameters<typeof captureCallback>[2] = {},
): Promise<CallbackOutcome> {
  const parsed = callbackSchema.safeParse(body);
  if (!parsed.success) return { kind: "invalid" };
  if (parsed.data.website) return { kind: "discarded" };
  const result = await captureCallback(parsed.data, meta, deps);
  return result.accepted ? { kind: "ok", ghl: result.ghl } : { kind: "rejected" };
}
