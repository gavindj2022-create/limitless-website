/**
 * The ONE set of public business contact details (confirmed by Gav 2026-12-04).
 * Every page, the footer, and the JSON-LD schema read from here.
 * - Business name is "Limitless". Never add "LLC" or a legal name.
 * - Main public phone is the business line. The Bella line is a DEMO only.
 * - We reach people by email and phone call. Do not promise texts/SMS.
 */
export const contact = {
  name: "Limitless",
  email: "limitlessgav@gmail.com",
  phone: {
    display: "(309) 340-2657",
    href: "tel:+13093402657",
    schema: "+1-309-340-2657",
  },
  address: {
    street: "271 E Old Hickory St",
    city: "Metamora",
    region: "IL",
    postalCode: "61548",
    country: "US",
    oneLine: "271 E Old Hickory St, Metamora, IL 61548",
  },
  /** Bella AI front desk DEMO line. Label it as a demo wherever it appears. */
  demoPhone: {
    display: "(312) 313-1478",
    href: "tel:+13123131478",
  },
} as const;
