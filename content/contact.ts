/**
 * The ONE set of public business contact details (confirmed by Gav 2026-12-04).
 * Every page, the footer, and the JSON-LD schema read from here.
 * - Business name is "Limitless". Never add "LLC" or a legal name.
 * - The only public phone is the business line. Do not publish the Bella demo line.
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
    /** What the footer shows: city only (Gav 12-10, no street on every page). */
    cityLine: "Metamora, IL",
  },
} as const;
