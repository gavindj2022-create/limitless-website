import { after, NextResponse } from "next/server";
import { matchBellaQuestion } from "@/lib/bella-faq-match";
import { getClientIp, isSameOrigin, readLimitedJson } from "@/lib/request-guards";
import { rateLimit, rateLimitConfigs } from "@/lib/rate-limit";
import { logQuestionToSheet } from "@/lib/sheet-log";
import { chatRequestSchema } from "@/lib/validation";

const json = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

// Canned answers only. No model is called here.
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return json({ error: "Request not allowed." }, 403);
  const body = await readLimitedJson(request);
  if (!body.ok) return json({ error: body.status === 413 ? "Request too large." : "Invalid request." }, body.status);
  const parsed = chatRequestSchema.safeParse(body.value);
  if (!parsed.success) return json({ error: "Invalid request." }, 400);

  const ip = getClientIp(request);
  if (!rateLimit.check(`chat:${ip}`, rateLimitConfigs.chat).success) {
    return json({ error: "Too many questions. Please try later." }, 429);
  }

  const input = parsed.data;
  const match = matchBellaQuestion(input.message);
  // Log after the reply is sent so the sheet never slows the answer down.
  after(() => logQuestionToSheet(input.message, input.page, match.matchId ? "FAQ answer" : "No match", match.matchId));
  return json({ mode: "faq", ...match });
}
