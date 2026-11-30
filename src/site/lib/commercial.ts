/**
 * Commercial facts published on the website.
 *
 * This file is the single source of truth for starting prices, typical
 * timelines, the customer-supplied cloth policy and service-to-enquiry mapping.
 * Only the business-approved baseline is published. Anything not listed here
 * (women's garments, Kaketsugi, fabric upgrades) must not be shown as a price.
 * See docs/upgrade-audit.md for the approval record.
 */

/** Business-approved starting prices (INR). Final quotation follows consultation. */
export const STARTING_PRICES = {
  businessSuit: 15000,
  tuxedo: 13500,
  classicSherwani: 13500,
  shirt: 1200,
  kurta: 1500,
} as const;

/** Formats whole rupees with Indian digit grouping for the first thousand onwards, e.g. ₹15,000. */
export function formatINR(amount: number): string {
  return `₹${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export const PRICE_NOTE =
  "Final quotation follows your consultation and garment specification, including cloth, construction, detailing and handwork.";

export const TIMELINE_NOTE =
  "Typical timelines confirmed for your garment at consultation. They are estimates, not guarantees, and depend on cloth, fittings and your schedule.";

export const STARTING_PRICE_LIST = [
  { garment: "Bespoke business suit", amount: STARTING_PRICES.businessSuit },
  { garment: "Tuxedo", amount: STARTING_PRICES.tuxedo },
  { garment: "Classic sherwani", amount: STARTING_PRICES.classicSherwani },
  { garment: "Shirt", amount: STARTING_PRICES.shirt },
  { garment: "Kurta", amount: STARTING_PRICES.kurta },
] as const;

export const TIMELINE_LIST = [
  { garment: "Standard suit", days: 15 },
  { garment: "Full-canvas suit", days: 30 },
  { garment: "Tuxedo", days: 15 },
  { garment: "Sherwani", days: 15 },
  { garment: "Shirt", days: 10 },
  { garment: "Wedding group order", days: 30 },
] as const;

/** Customer-supplied cloth: disclosed wording, preserved from the approved policy. */
export const CUSTOMER_FABRIC_POLICY = [
  "You can share or bring your own cloth. Aurum Bespoke assesses its suitability, quantity and condition.",
  "Design and charges are discussed after assessment, and acceptance depends on that assessment.",
  "Customer-supplied cloth can have defects, shrinkage and colour variation inherent to the cloth. These are disclosed before work begins.",
] as const;

/** Women's service reference photograph (licensed stock, see docs/upgrade-audit.md). */
export const WOMENS_IMAGE = {
  src: "/images/womens-bespoke-formal-wear.jpg",
  width: 900,
  height: 1200,
  alt: "Woman in a blue tailored suit jacket and trousers, posing against a grey wall",
  caption: "Illustrative stock photograph. Not a photograph of an Aurum Bespoke commission.",
} as const;

export const WOMENS_REQUIREMENT = "Women's Formal Wear";
export const WOMENS_SERVICE_PATH = "/services/womens-bespoke-formalwear-bangalore/";

/** Price line shown on each collection card, keyed by collection id. */
export const COLLECTION_PRICING: Record<string, { from: number; line: string } | undefined> = {
  "business-suits": { from: STARTING_PRICES.businessSuit, line: `Bespoke commissions from ${formatINR(STARTING_PRICES.businessSuit)}` },
  tuxedos: { from: STARTING_PRICES.tuxedo, line: `Tuxedo commissions from ${formatINR(STARTING_PRICES.tuxedo)}` },
  sherwanis: { from: STARTING_PRICES.classicSherwani, line: `Classic sherwanis from ${formatINR(STARTING_PRICES.classicSherwani)}` },
  shirts: { from: STARTING_PRICES.shirt, line: `Shirts from ${formatINR(STARTING_PRICES.shirt)}` },
  "kurtas-achkans": { from: STARTING_PRICES.kurta, line: `Kurtas from ${formatINR(STARTING_PRICES.kurta)}` },
};

export type ServiceFacts = {
  /** Value pre-selected in the booking form when a visitor clicks through from this service. */
  requirement: string;
  /** Human-readable investment line. */
  price: string;
  /** Human-readable typical timeline. */
  timeline: string;
  /** Approved "from" amount, used for structured data only when present. */
  minPrice?: number;
};

const DEFAULT_FACTS: ServiceFacts = {
  requirement: "Not sure yet — please advise",
  price: "Quoted individually after consultation",
  timeline: "Confirmed for each garment at consultation",
};

const SERVICE_FACTS: Record<string, ServiceFacts> = {
  "bespoke-suits-bangalore": {
    requirement: "Business Suits",
    minPrice: STARTING_PRICES.businessSuit,
    price: `Bespoke business suits from ${formatINR(STARTING_PRICES.businessSuit)}`,
    timeline: "15 days for a standard suit · 30 days for a full-canvas suit (typical)",
  },
  "made-to-measure-bangalore": {
    requirement: "Multiple pieces / wardrobe",
    minPrice: STARTING_PRICES.shirt,
    price: `Shirts from ${formatINR(STARTING_PRICES.shirt)}`,
    timeline: "10 days for a shirt (typical)",
  },
  "wedding-suits-bangalore": {
    requirement: "Wedding Suits",
    minPrice: STARTING_PRICES.classicSherwani,
    price: `Tuxedos and classic sherwanis from ${formatINR(STARTING_PRICES.tuxedo)}`,
    timeline: "15 days for suits, tuxedos and sherwanis · 30 days for wedding group orders (typical)",
  },
  "corporate-wardrobe-bangalore": {
    requirement: "Multiple pieces / wardrobe",
    price: "Quoted for each programme after a requirements discussion",
    timeline: "Agreed for each programme at consultation",
  },
  "womens-bespoke-formalwear-bangalore": {
    requirement: WOMENS_REQUIREMENT,
    price: "Quoted individually after consultation",
    timeline: "Confirmed for each garment at consultation",
  },
};

export function getServiceFacts(slug: string): ServiceFacts {
  return SERVICE_FACTS[slug] ?? DEFAULT_FACTS;
}
