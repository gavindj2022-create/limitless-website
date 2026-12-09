// Branded email templates for the audit claim and callback flow. Email-safe markup,
// inline styles, and no React or Next.js imports.

const C = {
  bg: "#F1EEE9",
  card: "#FFFFFF",
  ink: "#0B0B0A",
  ink2: "#4C4B48",
  muted: "#908E89",
  warm: "#C2997A",
  cyan: "#7A93C2",
  border: "rgba(12,12,11,0.07)",
};

function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shell(innerHtml: string, preheader = ""): string {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
  </head>
  <body style="margin:0;padding:0;background:${C.bg};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:${C.ink};">
    <span style="display:none!important;visibility:hidden;opacity:0;height:0;width:0;overflow:hidden;mso-hide:all;">${esc(preheader)}</span>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};padding:24px 12px;">
      <tr><td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:${C.card};border-radius:20px;overflow:hidden;border:1px solid ${C.border};">
          <tr><td style="height:6px;line-height:6px;font-size:6px;background:linear-gradient(90deg,${C.warm},${C.cyan});">&nbsp;</td></tr>
          <tr><td style="padding:26px 32px 6px;">
            <table role="presentation" cellpadding="0" cellspacing="0"><tr>
              <td style="vertical-align:middle;"><div style="width:34px;height:34px;border-radius:50%;background:${C.ink};color:#fff;text-align:center;line-height:34px;font-size:18px;font-weight:bold;">∞</div></td>
              <td style="vertical-align:middle;padding-left:10px;font-weight:bold;font-size:18px;letter-spacing:-0.01em;">Limitless</td>
            </tr></table>
          </td></tr>
          ${innerHtml}
          <tr><td style="padding:22px 32px;border-top:1px solid ${C.border};">
            <div style="font-size:13px;color:${C.muted};line-height:1.5;"><strong style="color:${C.ink2};">Limitless</strong>, Google reviews for local trades.<br />Reply to this email and a real person will get back to you.</div>
          </td></tr>
        </table>
        <div style="font-size:11px;color:${C.muted};padding:14px 0;">© ${new Date().getFullYear()} Limitless. All rights reserved.</div>
      </td></tr>
    </table>
  </body>
</html>`;
}

const yesNo = (value: boolean) => (value ? "Yes" : "No");

export function auditClaimNotificationEmail(
  claim: {
    name: string;
    business: string;
    phone: string;
    email: string;
    listing?: string;
    trade: string;
    smsService: boolean;
    smsMarketing: boolean;
    page: string;
  },
  meta: { ip: string; at: string },
): string {
  const inner = `<tr><td style="padding:18px 32px 28px;line-height:1.6;">
    <div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${C.muted};">New free 17-point audit request</div>
    <h1 style="font-size:24px;margin:10px 0;">${esc(claim.name)}</h1>
    <p>Business: ${esc(claim.business)}<br />Trade: ${esc(claim.trade)}<br />Email: ${esc(claim.email)}<br />Phone: ${esc(claim.phone)}<br />Listing: ${esc(claim.listing || "Not provided")}<br />Page: ${esc(claim.page)}</p>
    <p>Service texts: ${yesNo(claim.smsService)}<br />Marketing texts: ${yesNo(claim.smsMarketing)}<br />Time: ${esc(meta.at)}<br />IP: ${esc(meta.ip)}</p>
  </td></tr>`;
  return shell(inner, "New free 17-point audit request");
}

export function auditClaimAutoreplyEmail(name: string, calendarUrl: string): string {
  const inner = `<tr><td style="padding:18px 32px 28px;line-height:1.6;">
    <h1 style="font-size:24px;margin:10px 0;">Got it, ${esc(name)}.</h1>
    <p>Gavin will check your business on 17 points, then call you to go over it.</p>
    <p><a href="${esc(calendarUrl)}" style="color:${C.ink};">Pick a time</a>: ${esc(calendarUrl)}</p>
  </td></tr>`;
  return shell(inner, "We got your request.");
}

export function callbackNotificationEmail(
  request: { name: string; phone: string; bestTime: string; smsService: boolean; smsMarketing: boolean },
  meta: { ip: string; at: string },
  page = "/gavin",
): string {
  const inner = `<tr><td style="padding:18px 32px 28px;line-height:1.6;">
    <div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${C.muted};">Call back request</div>
    <h1 style="font-size:24px;margin:10px 0;">${esc(request.name)}</h1>
    <p>Phone: <a href="tel:${esc(request.phone)}" style="color:${C.ink};">${esc(request.phone)}</a><br />Best time: ${esc(request.bestTime)}<br />Page: ${esc(page)}</p>
    <p>Service texts: ${yesNo(request.smsService)}<br />Marketing texts: ${yesNo(request.smsMarketing)}<br />Time: ${esc(meta.at)}<br />IP: ${esc(meta.ip)}</p>
  </td></tr>`;
  return shell(inner, "Call back request");
}
