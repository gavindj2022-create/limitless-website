import { bellaExtraItems, faqItems } from "../content/faq.ts";
import { CONTACT, PLANS } from "./site-content.ts";

// Internal file name only. Nothing here is shown to visitors except the canned replies below.
export const GREETING_ANSWER = "Hi! Ask me what we do, what it costs, or how setup works.";
export const NO_MATCH_ANSWER = `I'm not sure on that one. Ask Gavin: call ${CONTACT.phoneDisplay} or get your free audit.`;

export const AUDIT_FREE_ANSWER = `Yes, the audit is free. Get it on the Book page. Plans start at ${PLANS[0].price}/mo.`;

export type BellaChip = { label: string; action: "ask" | "book" | "call"; value?: string };
export type BellaReply = { reply: string; matchId: string | null; chips: BellaChip[] };

// Light plural folding for keyword scoring only ("plumbers" -> "plumber").
const stem = (value: string) => value.split(" ").map((w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w)).join(" ");

const words = (value: string) => value.toLowerCase().normalize("NFKC").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

const related: BellaChip[] = [
  { label: "Get my free audit", action: "book" },
];

const noMatchChips: BellaChip[] = [
  { label: "Get my free audit", action: "book" },
  { label: "Call Gavin", action: "call" },
];

const askChips: BellaChip[] = [
  { label: "What do you do?", action: "ask", value: "What do you do?" },
  { label: "How much does it cost?", action: "ask", value: "How much does it cost?" },
  { label: "How fast is setup?", action: "ask", value: "How fast is setup?" },
  { label: "Get my free audit", action: "book" },
];

const PRICE = /\b(?:how much|price|prices|pricing|cost|costs|fee|fees|charge|charges|expensive|cheap|afford|budget|rates?)\b|\b(?:monthly|per month) (?:fee|cost|price|charge)\b/;
const AUDIT_FREE = /\bis (?:it|the audit|the call|this) free\b|\bfree (?:audit|consultation|call)\b/;
const GREETING = /^(?:hi|hey|hello|yo|hiya|good (?:morning|afternoon|evening)|sup|whats up)(?: there)?$/;
const items = [...faqItems, ...bellaExtraItems];
const costItem = faqItems.find((item) => item.id === "cost");

export function matchBellaQuestion(message: string): BellaReply {
  const normalized = words(message.slice(0, 1000));
  const padded = ` ${stem(normalized)} `;
  if (!normalized) return { reply: GREETING_ANSWER, matchId: "greeting", chips: askChips };
  if (GREETING.test(normalized)) return { reply: GREETING_ANSWER, matchId: "greeting", chips: askChips };
  if (AUDIT_FREE.test(normalized) && !PRICE.test(normalized)) return { reply: AUDIT_FREE_ANSWER, matchId: "audit", chips: related };
  if (costItem && PRICE.test(normalized)) return { reply: costItem.answer, matchId: "cost", chips: related };

  let best: { id: string; answer: string; score: number } | null = null;
  for (const item of items) {
    if (item.id === "cost") continue;
    let score = 0;
    for (const keyword of item.keywords) {
      const term = stem(words(keyword));
      if (term.length > 2 && padded.includes(` ${term} `)) score += term.includes(" ") ? 4 : 2;
    }
    if (normalized === words(item.question)) score += 10;
    if (score >= 2 && (!best || score > best.score)) best = { id: item.id, answer: item.answer, score };
  }
  if (best) return { reply: best.answer, matchId: best.id, chips: related };
  return { reply: NO_MATCH_ANSWER, matchId: null, chips: noMatchChips };
}
