// Single source of truth for site copy. No Node-only imports: client components use this.

export const BRAND_NAME = "Limitless";

export const CONTACT = {
  email: "limitlessgav@gmail.com",
  phoneDisplay: "(309) 340-2657",
  phoneE164: "+13093402657",
  address: "271 E Old Hickory St, Metamora, IL 61548",
  calendarUrl: "https://link.golimitlessagi.com/widget/bookings/limitless-free-audit",
};

export type Plan = {
  id: "bronze" | "silver" | "gold" | "website";
  name: string;
  price: string;
  cadence: "/mo" | "one-time";
  popular?: boolean;
  bullets: string[];
};

export const PLANS_HEADLINE = "Pick a plan. Move up anytime.";
export const GUARANTEE_LINE = "30-day money-back guarantee. No contract.";

export const PLANS: Plan[] = [
  {
    id: "bronze",
    name: "Bronze",
    price: "$297",
    cadence: "/mo",
    bullets: [
      "Texts every customer after jobs",
      "Sends your Google review link",
      "Unhappy? You hear first",
      "Shows who tapped the link",
    ],
  },
  {
    id: "silver",
    name: "Silver",
    price: "$497",
    cadence: "/mo",
    popular: true,
    bullets: [
      "Everything in Bronze",
      "We reply to your reviews",
      "Missed call? We text back",
      "Chat box on your website",
      "One text to old customers",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    price: "$1,497",
    cadence: "/mo",
    bullets: [
      "Everything in Silver",
      "We answer your phone 24/7",
      "New leads texted in seconds",
      "Customers book online themselves",
      "Reminder texts before each job",
      "Monthly texts to old customers",
      "Free website after 3 months",
      "Monthly call with Gavin",
    ],
  },
  {
    id: "website",
    name: "Website",
    price: "$2,497",
    cadence: "one-time",
    bullets: [
      "Website built for you",
      "Built for Google searches",
      "Quote form on every page",
    ],
  },
];

/** Trades the free audit form offers. Shared by the form and its server check. */
export const AUDIT_TRADES = ["Tree service", "Roofing", "HVAC", "Plumbing", "Junk removal", "Other"] as const;

export const SMS_CONSENT = {
  service: `Yes, text me about my audit and appointments from ${BRAND_NAME}. Message frequency varies. Msg and data rates may apply. Reply STOP to stop, HELP for help.`,
  marketing: `Yes, send me tips and offers by text from ${BRAND_NAME}. Up to 4 msgs/month. Msg and data rates may apply. Reply STOP to stop, HELP for help.`,
};

// Words a visitor must never see. "Google Review Agent" is the one allowed use of "agent".
// No global flag: these are used with .test() and must stay stateless.
export const BANNED_PATTERNS: RegExp[] = [
  /\bAI\b/, // case-sensitive whole word
  /\bagentic\b/i,
  /(?<!Google Review )\bagent\b/i,
  /\bagents\b/i,
  /GoHighLevel/i,
  /HighLevel/i,
  /LeadConnector/i,
  /\bLLC\b/,
  /missed-call text back/i,
  /win-back/i,
  /reactivation/i,
  /\bworkflows?\b/i,
  /\bCRM\b/,
  /\bfunnels?\b/i,
  /\bSMS\b/,
  /\u2014/, // em-dash
];
