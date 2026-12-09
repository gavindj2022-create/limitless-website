import { CONTACT, GUARANTEE_LINE, PLANS } from "../lib/site-content.ts";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  keywords: readonly string[];
};

const planList = PLANS.map((plan) => `${plan.name} ${plan.price}${plan.cadence === "/mo" ? "/mo" : " one-time"}`).join(", ");

/** Shown on /faq and used by the Questions bubble. Plans come from lib/site-content. */
export const faqItems: FaqItem[] = [
  {
    id: "reviews",
    question: "How do more reviews get me calls?",
    answer: "People read Google reviews before they call. More fresh 5-star reviews help you show up higher on Google Maps and win the call.",
    keywords: ["reviews", "review", "google reviews", "more reviews", "get calls", "more calls", "google maps", "maps", "found on google", "rank", "ranking", "stars"],
  },
  {
    id: "customer",
    question: "What does my customer get?",
    answer: "A short text after the job with your Google review link. Every customer gets asked.",
    keywords: ["my customer get", "customers get", "customer get", "what do customers", "review link", "text my customers", "texts"],
  },
  {
    id: "unhappy",
    question: "What if a customer is unhappy?",
    answer: "You get an alert first. You fix it. Then they still get your review link.",
    keywords: ["unhappy", "upset", "angry", "complaint", "complain", "bad review", "bad reviews", "negative", "one star", "1 star", "mad"],
  },
  {
    id: "cost",
    question: "How much does it cost?",
    answer: `The audit is free. Plans: ${planList}. ${GUARANTEE_LINE}`,
    keywords: ["cost", "price", "pricing", "charge", "fee", "expensive", "plans", "plan"],
  },
  {
    id: "contract",
    question: "Is there a contract?",
    answer: GUARANTEE_LINE,
    keywords: ["contract", "contracts", "commitment", "lock in", "cancel", "cancel anytime", "refund", "money back", "guarantee"],
  },
  {
    id: "setup",
    question: "How fast is setup?",
    answer: "Live in about a week. Phone carriers approve texting first.",
    keywords: ["setup", "set up", "how fast", "how long", "how quickly", "timeline", "go live"],
  },
  {
    id: "technical",
    question: "Do I need to be good with tech?",
    answer: "No. We set it up for you. You keep doing your jobs.",
    keywords: ["techy", "technical", "tech", "tech savvy", "computers", "not good with", "easy to use"],
  },
  {
    id: "services",
    question: "What does Limitless do?",
    answer: "We text your customers after every job and ask for a Google review. More reviews help local trades get found on Google.",
    keywords: ["what do you do", "what does limitless do", "services", "service", "offer", "what can you do", "how it works", "how does it work"],
  },
  {
    id: "start",
    question: "How do I get started?",
    answer: "Get your free audit on the Book page. We check 17 things that bring you calls.",
    keywords: ["get started", "getting started", "start", "sign up", "next step", "book", "schedule", "appointment", "free audit", "audit"],
  },
  {
    id: "industries",
    question: "What kinds of businesses do you work with?",
    answer: "Local home service trades, like junk removal, plumbing, HVAC, roofing, and cleaning. We are based in Central Illinois.",
    keywords: ["what businesses", "kind of business", "kinds of business", "industries", "industry", "trades", "trade", "plumbing", "plumber", "hvac", "roofing", "contractor", "junk removal", "cleaning", "electrician", "home service"],
  },
];

/** Replies for the Questions bubble that do not belong on the FAQ page. */
export const bellaExtraItems: FaqItem[] = [
  {
    id: "gavin",
    question: "Who is Gavin?",
    answer: "Gavin Johnson is the founder of Limitless. He has a business degree from Eureka College and runs a rental business in Central Illinois.",
    keywords: ["gavin", "who is", "founder", "owner", "who runs", "about you"],
  },
  {
    id: "human",
    question: "Can I talk to a person?",
    answer: `Yes. Call ${CONTACT.phoneDisplay} or email ${CONTACT.email}.`,
    keywords: ["human", "person", "real person", "talk to someone", "speak to", "contact", "email", "phone", "call you"],
  },
];
