import { NextResponse } from "next/server";
import { Resend } from "resend";
import { callbackNotificationEmail } from "@/lib/email-templates";
import { syncLeadToGhl } from "@/lib/ghl";
import { rateLimit, rateLimitConfigs } from "@/lib/rate-limit";
import { getClientIp, isSameOrigin, readLimitedJson } from "@/lib/request-guards";
import { CONTACT } from "@/lib/site-content";
import { callbackSchema } from "@/lib/validation";

const response = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return response({ error: "Request not allowed." }, 403);

  const body = await readLimitedJson(request);
  if (!body.ok) return response({ error: "Invalid request." }, body.status);

  const parsed = callbackSchema.safeParse(body.value);
  if (!parsed.success) return response({ error: "Add your name and a 10-digit phone number." }, 400);
  const lead = parsed.data;

  // Quietly drop bot submissions.
  if (lead.website) return response({ ok: true });

  const ip = getClientIp(request);
  const allowed = rateLimit.check(`callback:${ip}`, rateLimitConfigs.contact);
  if (!allowed.success) return response({ error: "Too many requests. Try again later." }, 429);

  const meta = { ip, at: new Date().toISOString() };

  const emailTask = (async () => {
    try {
      const key = process.env.RESEND_API_KEY;
      if (!key) return false;
      const resend = new Resend(key);
      const sent = await resend.emails.send({
        from: process.env.EMAIL_FROM || "Limitless <onboarding@resend.dev>",
        to: process.env.LEAD_NOTIFY_EMAIL || CONTACT.email,
        subject: `Call back: ${lead.name} (${lead.bestTime})`,
        text: [
          "Call back request from /gavin",
          `Name: ${lead.name}`,
          `Phone: ${lead.phone}`,
          `Best time: ${lead.bestTime}`,
          `Service texts: ${lead.smsService ? "Yes" : "No"}`,
          `Marketing texts: ${lead.smsMarketing ? "Yes" : "No"}`,
          `Time: ${meta.at}`,
          `IP: ${meta.ip}`,
        ].join("\n"),
        html: callbackNotificationEmail(lead, meta),
      });
      return !sent.error;
    } catch {
      return false;
    }
  })();
  const ghlTask = syncLeadToGhl({
    name: lead.name,
    phone: lead.phone,
    tags: ["callback-request"],
    note: `Call back request. Best time: ${lead.bestTime}`,
    consent: { service: lead.smsService, marketing: lead.smsMarketing, at: meta.at, page: "/gavin", ip },
  }).then((r) => r.ok, () => false);

  const [emailed, ghl] = await Promise.all([emailTask, ghlTask]);
  if (!emailed && !ghl) return response({ error: "That didn't go through. Please text me instead." }, 503);
  return response({ ok: true });
}
