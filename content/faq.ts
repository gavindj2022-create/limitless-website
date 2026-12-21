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
    keywords: ["techy", "technical", "tech", "tech savvy", "computers", "not good with", "easy to use", "do anything", "have to do", "my part", "my end", "hands off"],
  },
  {
    id: "services",
    question: "What does Limitless do?",
    answer: "We help local trades win more jobs: Google review texts, a text back when you miss a call, phone answering, one inbox for leads, and websites.",
    keywords: ["what do you do", "what do you guys do", "you guys do", "what is limitless", "what is this", "what does limitless do", "services", "service", "offer", "what can you do", "how it works", "how does it work"],
  },
  {
    id: "start",
    question: "How do I get started?",
    answer: "Get your free audit on the Book page. We check your reviews, missed calls and website, then go over it with you in 15 minutes.",
    keywords: ["get started", "getting started", "start", "sign up", "next step", "book", "schedule", "appointment", "free audit", "audit"],
  },
  {
    id: "industries",
    question: "What kinds of businesses do you work with?",
    answer: "Local home service trades, like tree services, junk removal, plumbing, HVAC, roofing, and cleaning. We are based in Central Illinois.",
    keywords: ["what businesses", "kind of business", "kinds of business", "industries", "industry", "trades", "trade", "plumbing", "plumber", "hvac", "roofing", "contractor", "junk removal", "cleaning", "electrician", "home service"],
  },
];

/** Replies for the Questions bubble that do not belong on the FAQ page. */
export const bellaExtraItems: FaqItem[] = [
  {
    id: "textback",
    question: "What happens if I miss a call?",
    answer: "The caller gets a text from you in seconds, so they don't call someone else. They can text back, and it lands in your inbox. It comes with Silver and Gold.",
    keywords: ["miss a call", "missed call", "missed calls", "miss calls", "text back", "textback", "text them back", "hang up", "hangs up", "voicemail", "cant answer", "cant pick up"],
  },
  {
    id: "phone",
    question: "Can you answer my phone?",
    answer: "Yes. Bella answers your calls day and night, takes the name, number and job, and sends it to you. It comes with Gold.",
    keywords: ["answer my phone", "answer the phone", "answer calls", "answer my calls", "answering service", "receptionist", "after hours", "24 7", "bella", "pick up my calls", "phone answering"],
  },
  {
    id: "website",
    question: "Do you build websites?",
    answer: "Yes. A fast site for your trade with a call button and a quote form on every page. It is $2,497 one time, or free after 3 months on Gold.",
    keywords: ["website", "websites", "web site", "site", "web design", "landing page", "build a site"],
  },
  {
    id: "inbox",
    question: "Where do my leads go?",
    answer: "Calls, texts and web forms all land in one inbox on your phone, and follow-up texts go out for you. It comes with Silver and Gold.",
    keywords: ["inbox", "one inbox", "leads", "lead", "follow up", "follow ups", "crm", "one place", "organized", "app"],
  },
  {
    id: "chatbox",
    question: "Can you add a chat box to my website?",
    answer: "Yes. It answers common questions and collects the visitor's name and number for you. It comes with Silver and Gold.",
    keywords: ["chat box", "chatbox", "chatbot", "chat bot", "live chat", "chat", "widget"],
  },
  {
    id: "plans",
    question: "What is in each plan?",
    answer: "Bronze: review texts after every job. Silver: adds review replies, missed-call texts and a chat box. Gold: adds phone answering, online booking and a free website after 3 months. See them all on the Google Review Agent page.",
    keywords: ["bronze", "silver", "gold", "difference", "whats included", "what is included", "which plan", "compare", "packages", "package"],
  },
  {
    id: "replies",
    question: "Do you reply to my reviews?",
    answer: "Yes. On Silver and Gold we reply to your Google reviews for you.",
    keywords: ["reply to my reviews", "reply to reviews", "respond to reviews", "review replies", "answer reviews", "replies"],
  },
  {
    id: "howmany",
    question: "How many reviews will I get?",
    answer: "It depends on how many jobs you do. Every customer gets asked, so more jobs means more reviews. We never buy or fake reviews.",
    keywords: ["how many reviews", "how many", "fake reviews", "buy reviews", "guarantee reviews"],
  },
  {
    id: "work",
    question: "Can I see your work?",
    answer: "Yes. J.E. Ward, a junk removal company near Peoria, uses our website and Google review texts. See the Our work page.",
    keywords: ["examples", "example", "your work", "see your work", "worked with", "clients", "client", "portfolio", "case study", "proof", "je ward", "j e ward", "jeward"],
  },
  {
    id: "area",
    question: "Where are you located?",
    answer: "We are in Metamora, near Peoria, Illinois. We set everything up online, so you do not have to be local.",
    keywords: ["located", "location", "where are you", "based", "peoria", "illinois", "near me", "outside", "area", "local", "other states", "travel"],
  },
  {
    id: "privacy",
    question: "Is my customer info safe?",
    answer: "Yes. Your customer list stays in your account. We never sell it, and texts only go to your own customers.",
    keywords: ["safe", "secure", "security", "privacy", "private", "data", "sell my", "spam"],
  },
  {
    id: "seo",
    question: "Do you help me show up on Google?",
    answer: "Yes. Fresh reviews are a big boost on Google Maps, and our websites are built to show up in Google searches.",
    keywords: ["seo", "search engine", "google search", "show up on google", "show up", "first page", "found on google", "rank higher"],
  },
  {
    id: "ads",
    question: "Do you run ads?",
    answer: "Not right now. We focus on reviews, calls and your website, which bring in jobs without paying for ads.",
    keywords: ["ads", "ad", "advertising", "facebook", "google ads", "paid ads", "social media", "instagram"],
  },
  {
    id: "access",
    question: "Do you need my Google password?",
    answer: "No, never. For review replies you add us as a Manager on your Google profile, and you can remove us anytime.",
    keywords: ["password", "google login", "login", "log in", "google account", "access", "manager"],
  },
  {
    id: "pay",
    question: "How do I pay?",
    answer: "By card through a secure monthly link. No contract, and there is a 30-day money-back guarantee.",
    keywords: ["pay", "payment", "payments", "credit card", "card", "invoice", "paypal", "billing", "bill"],
  },
  {
    id: "hours",
    question: "When do the texts go out?",
    answer: "Review texts only go out between 8 AM and 9 PM, so nobody gets a late-night text.",
    keywords: ["customers at night", "at night", "night", "late", "what time", "hours", "weekend", "weekends", "early", "when do texts"],
  },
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
    keywords: ["human", "person", "real person", "talk to someone", "speak to", "contact", "email", "phone number", "your number", "call you", "reach you"],
  },
];
