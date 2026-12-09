// Server-only: pushes form leads into the agency GHL account.
// Never import this from a client component. Secrets come from env vars only.

import { toE164 } from "./phone.ts";

export type GhlLead = {
  name: string;
  email?: string;
  phone: string;
  business?: string;
  tags: string[];
  note: string;
  consent: { service: boolean; marketing: boolean; at: string; page: string; ip: string };
  /** True only for audit claims. Callback leads get no pipeline opportunity. */
  opportunity: boolean;
};

export type GhlResult = { ok: boolean; skipped?: boolean; error?: string };

type Deps = {
  fetchImpl?: typeof fetch;
  env?: Record<string, string | undefined>;
  timeoutMs?: number;
};

const BASE_URL = "https://services.leadconnectorhq.com";
const API_VERSION = "2021-07-28";
const DEFAULT_TIMEOUT_MS = 5000;

export { toE164 };

export async function syncLeadToGhl(lead: GhlLead, deps: Deps = {}): Promise<GhlResult> {
  try {
    const env = deps.env ?? process.env;
    if (env.GHL_SYNC !== "on") return { ok: false, skipped: true };

    const { GHL_PIT, GHL_LOCATION_ID, GHL_PIPELINE_ID, GHL_AUDIT_STAGE_ID } = env;
    if (!GHL_PIT || !GHL_LOCATION_ID) return { ok: false, error: "GHL env not configured" };

    const phone = toE164(lead.phone);
    if (!phone) return { ok: false, error: "invalid phone" };

    const fetchImpl = deps.fetchImpl ?? fetch;
    const timeoutMs = deps.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const deadline = Date.now() + timeoutMs;
    const headers = {
      Authorization: `Bearer ${GHL_PIT}`,
      Version: API_VERSION,
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    // One overall deadline; each call races the abort signal so a fetch that
    // ignores the signal still cannot hang the caller.
    const call = async (path: string, body: unknown): Promise<Record<string, unknown>> => {
      const remaining = Math.max(deadline - Date.now(), 1);
      const signal = AbortSignal.timeout(remaining);
      const timedOut = new Promise<never>((_, reject) => {
        signal.addEventListener("abort", () => reject(new Error("GHL request timed out")));
      });
      const run = (async () => {
        const res = await fetchImpl(`${BASE_URL}${path}`, {
          method: "POST",
          headers,
          body: JSON.stringify(body),
          signal,
        });
        if (!res.ok) throw new Error(`GHL ${path} failed: ${res.status}`);
        return (await res.json().catch(() => ({}))) as Record<string, unknown>;
      })();
      run.catch(() => {});
      return Promise.race([run, timedOut]);
    };

    const [firstName, ...rest] = lead.name.trim().split(/\s+/);
    const contactBody: Record<string, unknown> = {
      locationId: GHL_LOCATION_ID,
      firstName,
      lastName: rest.join(" "),
      phone,
      source: "limitless-website",
    };
    if (lead.email) contactBody.email = lead.email;
    if (lead.business) contactBody.companyName = lead.business;

    // No tags on the upsert: for a returning contact it would replace the tags
    // they already have. Tags are added on their own call below.
    const upsert = await call("/contacts/upsert", contactBody);
    const contact = upsert.contact as { id?: string } | undefined;
    const contactId = contact?.id;
    if (!contactId) return { ok: false, error: "no contact id returned" };

    if (lead.opportunity && GHL_PIPELINE_ID && GHL_AUDIT_STAGE_ID) {
      await call("/opportunities/", {
        pipelineId: GHL_PIPELINE_ID,
        locationId: GHL_LOCATION_ID,
        pipelineStageId: GHL_AUDIT_STAGE_ID,
        contactId,
        name: lead.business ? `${lead.business} - ${lead.name}` : lead.name,
        status: "open",
      });
    }

    const tags = [...lead.tags];
    if (lead.consent.service) tags.push("sms-service-consent");
    if (lead.consent.marketing) tags.push("sms-marketing-consent");
    // Additive: keeps any tags the contact already has.
    await call(`/contacts/${contactId}/tags`, { tags: Array.from(new Set(tags)) });

    // Opt-in proof lives in GHL: timestamp, page and IP. A failed note never
    // undoes the contact, tags or opportunity above.
    const noteBody = [
      lead.note,
      "",
      `Consent (service texts): ${lead.consent.service ? "yes" : "no"}`,
      `Consent (marketing texts): ${lead.consent.marketing ? "yes" : "no"}`,
      `Consent time: ${lead.consent.at}`,
      `Consent page: ${lead.consent.page}`,
      `Consent IP: ${lead.consent.ip}`,
    ].join("\n");
    try {
      await call(`/contacts/${contactId}/notes`, { body: noteBody });
    } catch (err) {
      console.error("GHL note failed:", err instanceof Error ? err.message : String(err));
    }

    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
