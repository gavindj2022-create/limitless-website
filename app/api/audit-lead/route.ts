import { NextResponse } from "next/server";
import { rateLimit, rateLimitConfigs } from "@/lib/rate-limit";
import { handleAuditClaim } from "@/lib/lead-capture";
import { getClientIp, isSameOrigin, readLimitedJson } from "@/lib/request-guards";

const response = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return response({ error: "Request not allowed." }, 403);

  const body = await readLimitedJson(request);
  if (!body.ok) {
    return response({ error: body.status === 413 ? "Request too large." : "Invalid request." }, body.status);
  }

  const ip = getClientIp(request);
  const allowed = rateLimit.check(`consulting-lead:${ip}`, rateLimitConfigs.contact);
  if (!allowed.success) return response({ error: "Too many requests. Try again later." }, 429);

  const outcome = await handleAuditClaim(body.value, { ip, at: new Date().toISOString() });
  if (outcome.kind === "invalid") return response({ error: "Validation failed", issues: outcome.issues }, 400);
  // Bot posts get a quiet success with nothing sent or stored.
  if (outcome.kind === "discarded") return response({ ok: true });
  if (outcome.kind === "rejected") {
    return response({ error: "We could not send this yet. Please try again or email Gavin directly." }, 503);
  }
  return response({ ok: true });
}
