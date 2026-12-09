import { NextResponse } from "next/server";
import { handleCallback } from "@/lib/lead-capture";
import { rateLimit, rateLimitConfigs } from "@/lib/rate-limit";
import { getClientIp, isSameOrigin, readLimitedJson } from "@/lib/request-guards";

const response = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return response({ error: "Request not allowed." }, 403);

  const body = await readLimitedJson(request);
  if (!body.ok) return response({ error: "Invalid request." }, body.status);

  const ip = getClientIp(request);
  const allowed = rateLimit.check(`callback:${ip}`, rateLimitConfigs.contact);
  if (!allowed.success) return response({ error: "Too many requests. Try again later." }, 429);

  const outcome = await handleCallback(body.value, { ip, at: new Date().toISOString() });
  if (outcome.kind === "invalid") return response({ error: "Add your name and a 10-digit phone number." }, 400);
  // Bot posts get a quiet success with nothing sent or stored.
  if (outcome.kind === "discarded") return response({ ok: true });
  if (outcome.kind === "rejected") return response({ error: "That didn't go through. Please text me instead." }, 503);
  return response({ ok: true });
}
