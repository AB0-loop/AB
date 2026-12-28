// Single source of truth for all site content & configuration.
//
// ACCURACY RULES ENFORCED HERE (business-approved facts only):
//  * Only the ten owner-approved FIXED STITCHING prices appear anywhere on the
//    site (see PRICES). They are stitching only; fabric is never included.
//    No "starting from" / "onwards" phrasing, and no invented fees.
//  * Only the six approved delivery timelines appear anywhere on the site.
//  * Half-canvas and full-canvas construction are both offered (jackets and
//    overcoats) and are always priced and displayed separately.
//  * The customer-supplied fabric policy is stated in full, including the
//    disclosure about inherent defects, shrinkage and colour variation.
//  * Reference photography is never presented as Aurum's own work.

import { SITE_URL } from "./public-config";

export { SITE_URL };

export const CONFIG = {
  brand: "Aurum Bespoke",
  founder: "Mohammed Ghouse",
  coFounder: "Mohammed Usman e Ghani",
  tagline: "Fit That Speaks.",
  shortTagline: "Fit That Speaks",
  websiteLabel: "aurumbespoke.com",
  websiteUrl: SITE_URL,
  phoneDisplay: "+91 81238 94565",
  phoneHref: "tel:+918123894565",
  whatsappNumber: "918123894565",
  email: "hello@aurumbespoke.com",
  emailHref: "mailto:hello@aurumbespoke.com",
  // Bookings post to our own endpoint, which stores them and emails the atelier.
  formEndpoint: "/api/bookings",
  city: "Bengaluru, Karnataka",
  /**
   * Atelier warehouse (workshop). The business model is private consultation
   * at the client's home or office — the warehouse is NOT a walk-in showroom.
   */
  warehouse: {
    line: "2nd Floor, No. 66, Pradeep Plaza, 2nd Cross, behind Prestige Man Store, Commercial Street",
    city: "Bengaluru",
    postalCode: "560001",
  },
  geo: { lat: 12.9716, lng: 77.5946 },
  hours: "By appointment · Monday–Saturday, 10:00–20:00",
  /** Google Business Profile — the strongest local-ranking signal we can declare. */
  googleBusinessProfile: "https://share.google/v4mBSOxk5qlljYpMV",
};

export function whatsappLink(message?: string) {
  const text = encodeURIComponent(
    message ?? "Hello Aurum Bespoke, I'd like to book a consultation."
  );
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${text}`;
}

export const SOCIALS = [
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/aurum.bespoke" },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=61577099666419" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@aurumBespokeofficial" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/aurumbespokeofficial" },
  { key: "x", label: "X", href: "https://x.com/Aurum_Bespoke" },
  { key: "whatsapp", label: "WhatsApp", href: whatsappLink() },
] as const;

export const NAV = [
  { label: "Home", href: "#home" },
  { label: "Atelier", href: "#story" },
  { label: "Garments", href: "#collections" },
  { label: "Pricing", href: "#pricing" },
  { label: "References", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
] as const;

/* Every section on the page — powers the footer index and the sitemap. */
export const SITE_SECTIONS = [
  { label: "Home", href: "#home" },
  { label: "The Atelier", href: "#story" },
  { label: "The Suit", href: "#suits" },
  { label: "Our Standards", href: "#why" },
  { label: "Garments & Services", href: "#collections" },
  { label: "Pricing & Timelines", href: "#pricing" },
  { label: "Your Fabric", href: "#fabric" },
  { label: "Garment References", href: "#portfolio" },
  { label: "The Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Book Consultation", href: "#booking" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * Hero background. Self-hosted (no third-party hotlinking). This is the LCP
 * element, so it is preloaded and served eagerly. Licensed stock photography —
 * a reference image, not an Aurum commission.
 */
export const HERO_IMAGE = {
  src: "/images/hero-cloth-shears.jpg",
  /** Narrower crop fetched by phones — roughly a third of the desktop bytes. */
  srcMobile: "/images/hero-cloth-shears-mobile.jpg",
  alt: "Hands cutting black suiting cloth with tailor’s shears along chalk pattern lines — licensed reference photograph",
};

/* ------------------------------------------------------------------ */
/* PRICING — owner-approved FIXED STITCHING prices (INR).               */
/* ------------------------------------------------------------------ */

export type PriceGroupKey = "suits" | "tuxedos" | "overcoats" | "ethnic" | "trousers" | "shirts";

export type PriceLine = {
  key: string;
  label: string;
  /** Compact label used in card summaries. */
  short: string;
  /** Fixed stitching price in INR. Stitching only — fabric excluded. */
  amount: number;
  group: PriceGroupKey;
  /**
   * How many garments the charge covers. A two-piece suit is the jacket AND the
   * trouser for one charge. This field exists so that no rate can be published
   * anywhere on the site without stating its scope.
   */
  pieces: number;
  /** Exactly what the charge buys, printed beside the figure. */
  includes: string[];
  /** Owner-confirmed clarification, where one is needed. */
  note?: string;
};

/**
 * The ONLY rupee figures published anywhere on this website. Each is a fixed
 * stitching charge; fabric is not included. Do not add, round, or reinterpret.
 *
 * OWNER-CONFIRMED SCHEDULE. Corrections applied here:
 *  - ₹12,500 / ₹20,000 are TWO-PIECE SUIT charges covering jacket and trouser
 *    together. The previous labels "Half Canvas Suit Jacket" and "Full Canvas
 *    Suit Jacket" described them as jacket-only, so a customer reading the
 *    ledger added the separate "Trouser ₹2,000" line and arrived at ₹14,500 for
 *    a suit that costs ₹12,500.
 *  - Tuxedos are charged at the same rates as a two-piece suit of the same
 *    construction, and are now published rather than withheld.
 *  - Sherwani is ₹13,500. It was published as "Basic Sherwani ₹13,000"; the
 *    qualifier is removed because no second sherwani grade is published.
 *  - Kurta ₹2,500 is newly published.
 *  - Overcoats keep their own separate rates.
 *
 * DELIBERATELY NOT ASSERTED (unconfirmed by the owner):
 *  - No three-piece suit price. The waistcoat is not described as a confirmed
 *    three-piece add-on.
 *  - Which trouser grade the two-piece includes, and whether a handmade trouser
 *    is a paid upgrade.
 *  - Any inclusion for the sherwani beyond its stitching charge.
 *  - Any price for Bandhgala/Jodhpuri or women's formalwear.
 */
export const PRICES: PriceLine[] = [
  {
    key: "two-piece-suit-half-canvas",
    label: "Two-piece Suit — Half Canvas",
    short: "Two-piece, half canvas",
    amount: 12500,
    group: "suits",
    pieces: 2,
    includes: ["Jacket", "Trouser"],
    note: "One charge for jacket and trouser together — not a jacket-only price.",
  },
  {
    key: "two-piece-suit-full-canvas",
    label: "Two-piece Suit — Full Canvas",
    short: "Two-piece, full canvas",
    amount: 20000,
    group: "suits",
    pieces: 2,
    includes: ["Jacket", "Trouser"],
    note: "One charge for jacket and trouser together — not a jacket-only price.",
  },
  {
    key: "tuxedo-half-canvas",
    label: "Tuxedo — Half Canvas",
    short: "Tuxedo, half canvas",
    amount: 12500,
    group: "tuxedos",
    pieces: 2,
    includes: ["Jacket", "Trouser"],
    note: "Charged at the same rate as a two-piece suit of the same construction.",
  },
  {
    key: "tuxedo-full-canvas",
    label: "Tuxedo — Full Canvas",
    short: "Tuxedo, full canvas",
    amount: 20000,
    group: "tuxedos",
    pieces: 2,
    includes: ["Jacket", "Trouser"],
    note: "Charged at the same rate as a two-piece suit of the same construction.",
  },
  {
    key: "overcoat-half-canvas",
    label: "Overcoat — Half Canvas",
    short: "Half canvas",
    amount: 16000,
    group: "overcoats",
    pieces: 1,
    includes: ["Overcoat"],
    note: "The coat alone. Priced separately from a suit.",
  },
  {
    key: "overcoat-full-canvas",
    label: "Overcoat — Full Canvas",
    short: "Full canvas",
    amount: 25000,
    group: "overcoats",
    pieces: 1,
    includes: ["Overcoat"],
    note: "The coat alone. Priced separately from a suit.",
  },
  { key: "sherwani", label: "Sherwani", short: "Sherwani", amount: 13500, group: "ethnic", pieces: 1, includes: ["Sherwani"] },
  { key: "bundi", label: "Bundi", short: "Bundi", amount: 4000, group: "ethnic", pieces: 1, includes: ["Bundi"] },
  {
    key: "waistcoat",
    label: "Waistcoat",
    short: "Waistcoat",
    amount: 3500,
    group: "ethnic",
    pieces: 1,
    includes: ["Waistcoat"],
    note: "Charged as its own garment. No three-piece package price is published.",
  },
  { key: "kurta", label: "Kurta", short: "Kurta", amount: 2500, group: "ethnic", pieces: 1, includes: ["Kurta"] },
  {
    key: "handmade-trouser",
    label: "Handmade Trouser",
    short: "Handmade trouser",
    amount: 3000,
    group: "trousers",
    pieces: 1,
    includes: ["Trouser"],
    note: "For a trouser commissioned on its own.",
  },
  {
    key: "trouser",
    label: "Trouser",
    short: "Trouser",
    amount: 2000,
    group: "trousers",
    pieces: 1,
    includes: ["Trouser"],
    note: "For a trouser commissioned on its own. A two-piece suit already includes a trouser.",
  },
  { key: "shirt", label: "Shirt", short: "Shirt", amount: 1500, group: "shirts", pieces: 1, includes: ["Shirt"] },
];

export const PRICE_GROUPS: { key: PriceGroupKey; title: string; blurb: string }[] = [
  {
    key: "suits",
    title: "Two-piece Suits",
    blurb:
      "One charge covering the jacket and the trouser together. Half canvas and full canvas are priced separately. Which trouser grade is included, and whether a handmade trouser is an upgrade, are confirmed at consultation.",
  },
  {
    key: "tuxedos",
    title: "Tuxedos",
    blurb: "Black-tie tailoring, charged at the same rate as a two-piece suit of the same construction.",
  },
  {
    key: "overcoats",
    title: "Overcoats",
    blurb: "The coat alone — a separate garment, not a variation of a suit. Half canvas and full canvas.",
  },
  {
    key: "ethnic",
    title: "Sherwani, Bundi, Waistcoat & Kurta",
    blurb: "Each is a distinct garment with its own charge.",
  },
  {
    key: "trousers",
    title: "Trousers",
    blurb: "For a trouser commissioned on its own. A two-piece suit already includes one.",
  },
  { key: "shirts", title: "Shirts", blurb: "Tailored to your measurements." },
];

export const PRICE_HEADING = "Fixed Stitching Prices";
export const PRICE_DISCLAIMER = "All prices are for stitching only. Fabric is not included.";
export const PRICE_SECONDARY_NOTE =
  "Garments not listed here — such as bandhgalas, jodhpuris, achkans and women's formalwear — are discussed and confirmed at consultation. No three-piece suit price is published: a waistcoat carries its own charge, and whether it forms part of a three-piece arrangement is confirmed at consultation.";

export const priceOf = (key: string): PriceLine | undefined => PRICES.find((p) => p.key === key);

/** Indian numbering, no decimals — the way a client reads a rate. */
export function formatINR(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}

/**
 * "₹1,500–₹25,000" — the lowest and highest published stitching charge, derived
 * from PRICES. This string was hand-typed separately into jsonld.tsx,
 * entity.json and the location pages, so three copies had to be kept in step by
 * hand whenever a rate moved.
 */
export const PRICE_RANGE: string = (() => {
  const amounts = PRICES.map((p) => p.amount);
  return `${formatINR(Math.min(...amounts))}–${formatINR(Math.max(...amounts))}`;
})();

/**
 * One published rate as a self-describing line, including its scope.
 *
 * Used by the machine-readable feeds so an AI answer cannot repeat the defect
 * this release corrects: quoting "₹12,500" without saying that it buys a jacket
 * AND a trouser. A bare "label: price" line is what allowed the jacket-only
 * misreading in the first place.
 */
export function priceLineText(p: PriceLine): string {
  const scope = p.pieces === 1 ? "single garment" : `${p.pieces} garments — ${p.includes.join(" + ")}`;
  return `- ${p.label}: ${formatINR(p.amount)} (${scope}; stitching only, fabric not included)`;
}

/** One approved timeline as text, honouring schedules confirmed at consultation. */
export function timelineLineText(t: TimelineLine): string {
  const when = t.days === null ? (t.note ?? "confirmed at consultation") : `${t.days} calendar days`;
  return `- ${t.label}: ${when}`;
}

/** "Two-piece, half canvas ₹12,500 · Two-piece, full canvas ₹20,000" for a set of price keys. */
export function priceSummary(keys: string[]): string {
  return keys
    .map((k) => priceOf(k))
    .filter((p): p is PriceLine => Boolean(p))
    .map((p) => `${p.short} ${formatINR(p.amount)}`)
    .join(" · ");
}

/* ------------------------------------------------------------------ */
/* TIMELINES — business-approved, indicative, never a guarantee.        */
/* ------------------------------------------------------------------ */

/**
 * `days: null` means the schedule is confirmed during consultation rather than
 * published as a number — used where no figure has been approved.
 */
export type TimelineLine = { label: string; days: number | null; note?: string };

/**
 * OWNER-CONFIRMED. An individual wedding suit follows its normal
 * construction-based timeline; only large or group wedding orders carry the
 * 30-day figure. The previous table listed "Wedding group orders 30 days"
 * beside a Wedding Suits card badged "30 days", which implied that every
 * wedding suit takes a month.
 */
export const TIMELINES: TimelineLine[] = [
  { label: "Standard suit", days: 15 },
  { label: "Full-canvas suit", days: 30 },
  { label: "Tuxedo", days: 15 },
  { label: "Sherwani", days: 15 },
  { label: "Shirt", days: 10 },
  { label: "Individual wedding suit", days: null, note: "Follows its normal construction-based timeline" },
  { label: "Large or group wedding orders", days: 30 },
  { label: "Overcoat", days: null, note: "Confirmed during consultation" },
];

export const TIMELINE_DISCLAIMER =
  "These are calendar-day timelines agreed at consultation, not unconditional guarantees. Actual scheduling depends on cloth, construction, detailing and fitting requirements. Your delivery date is confirmed personally before work begins.";

/* ------------------------------------------------------------------ */
/* CUSTOMER-SUPPLIED FABRIC POLICY — must be stated in full.            */
/* ------------------------------------------------------------------ */

export const FABRIC_POLICY = {
  heading: "Fabric sourcing and your cloth",
  intro:
    "Aurum Bespoke can source fabric or work with cloth supplied by the customer. Every customer-supplied fabric is assessed before anything is cut so that both sides know exactly what the commission involves.",
  steps: [
    {
      title: "Choose or bring the fabric",
      desc: "Discuss fabric sourced by Aurum Bespoke, or bring your own cloth and share details and photographs in advance so we can advise before you travel with it.",
    },
    {
      title: "We assess suitability, quantity and condition",
      desc: "The cloth is checked for weight, weave, defects and whether there is enough of it for the garment and pattern you have in mind.",
    },
    {
      title: "Design and charges are discussed",
      desc: "Once the fabric is understood, the design, construction and charges are agreed with you before any work starts.",
    },
    {
      title: "Acceptance depends on that assessment",
      desc: "We accept a commission only where the fabric is suitable for the garment requested. If it is not, we will tell you plainly and suggest an alternative.",
    },
  ],
  disclosure:
    "Please note: defects, shrinkage and colour variation that are inherent in customer-supplied fabric are outside our control and are not covered once the fabric has been accepted and cut. We will point out anything we can see during the assessment, but some faults only appear after cutting, washing or wear.",
};

/* ------------------------------------------------------------------ */
/* KAKETSUGI — investigated. NOT currently offered.                    */
/* ------------------------------------------------------------------ */

/**
 * Kaketsugi is a Japanese invisible-reweaving technique in which a damaged
 * area is reconstructed thread by thread from the garment's own cloth so the
 * repair disappears into the weave. It is not stitching, patching or ordinary
 * alteration, and it cannot promise an invisible result on every fabric or
 * every kind of damage.
 *
 * STATUS: Aurum Bespoke does not currently perform Kaketsugi and has no
 * verified in-house capability or specialist partner for it. It is therefore
 * deliberately NOT published as an available service, and no price, timeline
 * or result is claimed for it anywhere on this site.
 */
export const KAKETSUGI = {
  offered: false,
  name: "Kaketsugi",
  summary:
    "Kaketsugi is a Japanese invisible fabric-reweaving technique in which a damaged area is rebuilt thread by thread so the repair blends into the surrounding weave. It is a specialist discipline, not a general alteration.",
  status:
    "Aurum Bespoke does not currently offer Kaketsugi. We have no verified in-house capability and no confirmed specialist partner for it, so we do not accept reweaving commissions at this time.",
  limitations: [
    "Results depend heavily on the fabric, the weave, the size and location of the damage, and whether matching thread can be taken from the garment itself.",
    "A truly invisible repair cannot be promised for every fabric or every type of damage — particularly on heavily patterned, textured or very lightweight cloth.",
    "It is a slow, specialist process and is not comparable in cost or turnaround to ordinary stitching or patching.",
  ],
  enquiry:
    "If you are looking for invisible fabric reweaving, tell us about the garment and the damage and we will be honest about whether we can help. We will announce it here if the service becomes available.",
};

/* ------------------------------------------------------------------ */
/* COLLECTIONS — the service hierarchy.                                */
/* ------------------------------------------------------------------ */

export type Collection = {
  id: string;
  name: string;
  tagline: string;
  blurb: string;
  /** Compliant mannequin/craft photograph, where one exists. Otherwise a typographic card is shown. */
  image?: string;
  alt?: string;
  /** Keys into PRICES shown on the card. Never invented. */
  priceKeys?: string[];
  /** Approved indicative timeline, where one exists. */
  timelineDays?: number;
  /** Dedicated service page, where one exists. */
  href?: string;
};

export const COLLECTIONS: Collection[] = [
  {
    id: "business-suits",
    name: "Business Suits",
    tagline: "The boardroom",
    blurb: "Two-piece suits in single- or double-breasted cuts, built on a half canvas or full canvas construction. The jacket and the trouser are charged together as one commission.",
    image: "/images/jacket-on-stand.jpg",
    alt: "Black bespoke jacket in its basted fitting stage on a headless wooden tailor's stand",
    priceKeys: ["two-piece-suit-half-canvas", "two-piece-suit-full-canvas"],
    timelineDays: 15,
    href: "/services/bespoke-suits-bangalore/",
  },
  {
    id: "overcoats",
    name: "Overcoats",
    tagline: "The outer layer",
    blurb: "Single-breasted, double-breasted and Chesterfield overcoats, in half canvas or full canvas construction.",
    image: "/images/overcoat-on-stand.jpg",
    alt: "Camel tailored overcoat with flap pockets on a headless wooden tailor's stand",
    priceKeys: ["half-canvas-overcoat", "full-canvas-overcoat"],
    href: "/services/overcoats-bangalore/",
  },
  {
    id: "womens-formalwear",
    name: "Women's Formalwear",
    tagline: "The same discipline",
    blurb: "Tailored suits, blazers and formal separates, measured and fitted with the same rigour as our menswear.",
    image: "/images/womens-blazer-dress-form.jpg",
    alt: "Grey herringbone tailored blazer on a women's dress form",
    href: "/services/womens-bespoke-formalwear-bangalore/",
  },
  {
    id: "wedding-suits",
    name: "Wedding Suits",
    tagline: "The ceremony",
    blurb: "Ceremonial tailoring for the groom, cut for comfort, movement and the photographs that last a lifetime.",
    image: "/images/wedding-suit.jpg",
    alt: "Ivory three-piece wedding suit with peak lapels displayed on a headless tailoring form",
    priceKeys: ["two-piece-suit-half-canvas", "two-piece-suit-full-canvas", "sherwani"],
    href: "/services/wedding-suits-bangalore/",
  },
  {
    id: "tuxedos",
    name: "Tuxedos",
    tagline: "Black tie",
    blurb: "Evening and black-tie tailoring, with lapel, cloth and fit chosen for your event. Charged at the same rate as a two-piece suit of the same construction.",
    priceKeys: ["tuxedo-half-canvas", "tuxedo-full-canvas"],
    timelineDays: 15,
    href: "/services/wedding-suits-bangalore/",
  },
  {
    id: "sherwanis",
    name: "Sherwanis",
    tagline: "The celebration",
    blurb: "Sherwanis cut for ceremony, with embroidery, buttons and dupatta styling agreed before work begins.",
    priceKeys: ["sherwani"],
    timelineDays: 15,
    href: "/services/wedding-suits-bangalore/",
  },
  {
    id: "bandhgala-jodhpuri",
    name: "Bandhgala & Jodhpuri",
    tagline: "Closed collar",
    blurb: "Closed-collar formal jackets for Indian occasionwear, with collar, length and cloth discussed for the event.",
    image: "/images/bandhgala.jpg",
    alt: "Black bandhgala jacket with a closed standing collar and covered buttons on a headless tailoring form",
  },
  {
    id: "bundis-kurtas",
    name: "Bundis, Kurtas & Achkans",
    tagline: "Festive & ceremonial",
    blurb: "Bundis, kurtas and achkans measured and finished for the season and the function.",
    priceKeys: ["bundi", "kurta"],
  },
  {
    id: "waistcoats",
    name: "Waistcoats",
    tagline: "Under the jacket",
    blurb: "Waistcoats cut to sit cleanly under a jacket, or worn on their own. Charged as their own garment; any three-piece arrangement is confirmed at consultation.",
    image: "/images/waistcoat-dress-form.jpg",
    alt: "Tailored waistcoat on a dress form beside pattern sketches in a tailoring studio",
    priceKeys: ["waistcoat"],
  },
  {
    id: "trousers",
    name: "Trousers",
    tagline: "The foundation of the line",
    blurb: "Trousers and handmade trousers, each priced as its own garment. A two-piece suit already includes a trouser.",
    priceKeys: ["handmade-trouser", "trouser"],
  },
  {
    id: "shirts",
    name: "Shirts",
    tagline: "Beneath it all",
    blurb: "Shirts tailored to your measurements, with collar, cuff and cloth chosen for how you wear them.",
    image: "/images/shirt.jpg",
    alt: "Ivory bespoke dress shirt with a spread collar and double cuffs on a headless tailoring form",
    priceKeys: ["shirt"],
    timelineDays: 10,
    href: "/services/made-to-measure-bangalore/",
  },
  {
    id: "corporate-tailoring",
    name: "Corporate Tailoring",
    tagline: "For teams",
    blurb: "Unified wardrobes tailored for teams, hotels and premium establishments, repeatable and consistent.",
    image: "/images/atelier-studio.jpg",
    alt: "Suit jackets on wooden tailor's stands in a bright studio, with a camel overcoat at the edge of frame",
    href: "/services/corporate-wardrobe-bangalore/",
  },
];

/* Suits promoted as the flagship category */
export const SUITS = {
  intro:
    "The suit is our flagship discipline. Each Aurum suit is cut to the garment and measurement requirements agreed at consultation, with half-canvas or full-canvas construction available according to the commission.",
  details: [
    { title: "Half canvas or full canvas", desc: "A canvas supports the jacket front. Full canvas runs through the chest and lapel for the cleanest roll; half canvas supports the chest. Each has its own fixed stitching price." },
    { title: "Lapel architecture", desc: "Notch, peak or shawl — the lapel line is cut to your build and to the occasion the suit is made for." },
    { title: "Buttonhole & cuff detailing", desc: "Working cuffs and buttonhole placement chosen with you, so the finish matches how the suit will actually be worn." },
    { title: "Your cloth", desc: "Bring your own fabric or discuss sourcing options — either way the cloth is assessed for weight, weave and quantity before anything is cut." },
    { title: "Fit, your way", desc: "Slim, tailored or classic — drawn to your posture and shoulder line, never from a size chart." },
    { title: "Personal monogramming", desc: "Personalised monogramming is offered according to customer preference." },
  ],
};

export type ProcessStep = {
  no: string;
  title: string;
  desc: string;
  icon: "consult" | "fabric" | "measure" | "trial" | "deliver";
};

export const PROCESS: ProcessStep[] = [
  {
    no: "01",
    title: "WhatsApp Enquiry",
    desc: "Begin with an enquiry on WhatsApp and share the garment, occasion and preferred area.",
    icon: "consult",
  },
  {
    no: "02",
    title: "Appointment Confirmation",
    desc: "Aurum Bespoke confirms availability and arranges the private consultation personally.",
    icon: "fabric",
  },
  {
    no: "03",
    title: "Fabric Selection or Assessment",
    desc: "Choose cloth from Aurum's sourcing options or have supplied fabric assessed for suitability, quantity and condition.",
    icon: "fabric",
  },
  {
    no: "04",
    title: "Measurements",
    desc: "The customer is measured and the measurements and order details are recorded.",
    icon: "measure",
  },
  {
    no: "05",
    title: "Payment",
    desc: "The agreed garment, fabric and stitching charges are confirmed before production.",
    icon: "deliver",
  },
  {
    no: "06",
    title: "Production",
    desc: "The garment is cut and made in-house, with the final inspection completed before the trial.",
    icon: "trial",
  },
  {
    no: "07",
    title: "Trial",
    desc: "The customer tries the garment so fit and detailing can be reviewed before completion.",
    icon: "trial",
  },
  {
    no: "08",
    title: "Final Delivery",
    desc: "The completed garment is delivered. Every commission includes one complimentary post-delivery alteration to help refine the final fit; additional alteration requirements are assessed individually.",
    icon: "deliver",
  },
];

export type Feature = { icon: string; title: string; desc: string };

export const FEATURES: Feature[] = [
  {
    icon: "home",
    title: "We Come to You, Twice",
    desc: "A consultation with cloth books on your table, then a trial fitting in your own mirror. No showroom, no waiting rooms.",
  },
  {
    icon: "ruler",
    title: "Individually Measured",
    desc: "Your measurements and order details are recorded so the garment can be fitted and repeated work can be guided by your individual pattern.",
  },
  {
    icon: "fabric",
    title: "Your Fabric, Assessed",
    desc: "Bring your own cloth if you wish. We check its weight, weave and quantity first, and say plainly when it will not do the job.",
  },
  {
    icon: "refresh",
    title: "After Delivery",
    desc: "Every commission includes one complimentary post-delivery alteration to help refine the final fit. Additional alteration requirements are assessed individually.",
  },
];

/**
 * GARMENT REFERENCES — not a portfolio of Aurum commissions.
 *
 * These are licensed reference photographs used to show silhouette, cut and
 * cloth direction. They are stock images, NOT photographs of Aurum Bespoke's
 * own work, workshop or customers, and the section is labelled accordingly.
 */
export type PortfolioItem = {
  id: string;
  title: string;
  category: "Construction" | "Atelier" | "Cloth";
  image: string;
  alt: string;
  tall?: boolean;
};

export const PORTFOLIO: PortfolioItem[] = [
  { id: "p1", title: "A Jacket in Its Fitting Stage", category: "Construction", tall: true, image: "/images/jacket-on-stand.jpg", alt: "Black bespoke jacket in its basted fitting stage on a headless wooden tailor's stand, with a tape measure over the lapel" },
  { id: "p2", title: "Canvas & Basting Detail", category: "Construction", tall: true, image: "/images/canvas-front-detail.jpg", alt: "Close-up of a jacket front showing the canvas interlining and white basting stitches before finishing" },
  { id: "p4", title: "Basting on the Form", category: "Construction", tall: true, image: "/images/jacket-basting-dress-form.jpg", alt: "Camel jacket with white basting stitches marking the lapel and chest on a dress form" },
  { id: "p3", title: "Cloth & Cuff Detail", category: "Cloth", tall: true, image: "/images/fabric-detail.jpg", alt: "Close-up of a checked wool cloth and a sleeve cuff with a horn-effect button" },
];

export const PORTFOLIO_NOTES: Record<string, string> = {
  p1: "A jacket is basted and tried on a form or on the wearer before it is finished. Half canvas or full canvas, lapel and button stance are agreed for your commission.",
  p2: "The canvas sits between cloth and lining and shapes the chest and lapel. Full canvas runs through the whole front; half canvas supports the chest.",
  p4: "White basting threads mark the lapel roll and chest line so the jacket can be fitted and adjusted before it is stitched down for good.",
  p3: "Cloth weight, weave and cuff detail all affect how a garment sits. Compare real swatches rather than photographs.",
};

export const PORTFOLIO_DISCLAIMER =
  "These are licensed stock photographs (Pexels) illustrating tailoring construction. They are not photographs of Aurum Bespoke's own commissions, workshop or customers.";

export const SERVICE_AREAS = [
  "Bengaluru",
];

/* FAQ — powers the accordion AND the FAQPage structured data (AEO/SEO). */
export const FAQ = [
  {
    q: "How do I book a consultation?",
    a: "Tap any “Book Consultation” or WhatsApp button, or send your details through the booking form. Our atelier confirms your appointment — usually over WhatsApp — and arranges a visit to your home or office. Appointments are confirmed personally; nothing is booked automatically.",
  },
  {
    q: "Where do you offer consultations?",
    a: "Private consultations are available across Bengaluru, subject to appointment availability and confirmation. Aurum Bespoke operates by appointment only — there is no walk-in showroom — and the location of your home or office visit is confirmed by the atelier before an appointment is agreed.",
  },
  {
    q: "How much does a bespoke garment cost?",
    a: "Our stitching charges are fixed. A two-piece suit means the jacket and the trouser together: Two-piece Suit — Half Canvas ₹12,500 and Two-piece Suit — Full Canvas ₹20,000. A Tuxedo is charged at the same rate as a two-piece suit of the same construction, ₹12,500 or ₹20,000. Overcoats are separate garments: ₹16,000 half canvas and ₹25,000 full canvas. Sherwani ₹13,500, Bundi ₹4,000, Waistcoat ₹3,500, Kurta ₹2,500, Handmade Trouser ₹3,000, Trouser ₹2,000 and Shirt ₹1,500. All prices are for stitching only; fabric is not included. Garments not listed are discussed at consultation.",
  },
  {
    q: "How long does a bespoke garment take?",
    a: "The approved calendar-day timelines are 15 days for a standard suit, 30 days for a full-canvas suit, 15 days for a tuxedo, 15 days for a sherwani, 10 days for a shirt and approximately 30 days for large or group wedding orders. An individual wedding suit follows its normal construction-based timeline, and overcoat schedules are confirmed during consultation. These are the agreed production schedule communicated at consultation, not unconditional guarantees.",
  },
  {
    q: "Can I bring my own fabric?",
    a: "Yes. You bring or share the cloth, we assess its suitability, quantity and condition, then the design and charges are discussed and agreed. Acceptance depends on that assessment. Please note that defects, shrinkage and colour variation inherent in customer-supplied fabric are outside our control.",
  },
  {
    q: "Do you make tailoring for women?",
    a: "Yes. Women's bespoke formalwear — tailored suits, blazers, trousers and formal separates — is measured and fitted through the same private consultation process. Pricing and timelines are confirmed at consultation.",
  },
  {
    q: "How many visits are needed?",
    a: "Usually two: a first appointment for consultation and measurements, and a trial to refine the fit before final detailing. We come to you each time.",
  },
  {
    q: "Do you make wedding outfits for the full party?",
    a: "Yes. We coordinate tailoring for the groom, family and wedding party, and we’re open to collaborating with event planners and stylists to keep everything consistent.",
  },
  {
    q: "What if my body or fit changes later?",
    a: "Every commission includes one complimentary post-delivery alteration to refine the final fit. Additional alteration requirements are assessed individually, so bring the garment back and we will tell you plainly what is involved.",
  },
];

export type ServicePage = {
  slug: string;
  name: string;
  /** Reference photograph for this service (never an Aurum commission). */
  image?: string;
  imageAlt?: string;
  /** Caption printed beneath the picture; defaults to the licensed-stock wording. */
  imageCredit?: string;
  short: string;
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  includes: string[];
  sections: [string, string][];
  faqs: [string, string][];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "bespoke-suits-bangalore",
    name: "Bespoke Suits",
    image: "/images/jacket-on-stand.jpg",
    imageAlt: "Black bespoke jacket in its basted fitting stage on a headless wooden tailor's stand",
    short: "Garment-specific pattern development or adaptation, optional full-canvas construction and fittings refined for posture and proportion.",
    title: "Bespoke Suits in Bangalore",
    description: "Bespoke suits and jackets in Bangalore. Fixed stitching: half canvas ₹12,500, full canvas ₹20,000. Fabric not included. Private home or office fittings.",
    eyebrow: "The flagship discipline",
    lead: "A bespoke suit begins with your body rather than a stock block. We study stance, shoulder level, posture and proportion before cloth is cut, then refine the garment through a trial fitting.",
    includes: [
      "Private style consultation at your home or office",
      "Individual body and posture assessment",
      "Your fabric assessed, or sourcing options discussed",
      "Half canvas or full canvas construction, priced separately",
      "Trial fitting and final refinement",
      "Working cuffs and personal monogramming",
    ],
    sections: [
      ["Cut for the individual", "The pattern is developed for the wearer and adjusted for real posture. This gives the coat a cleaner chest, more natural collar and balanced skirt while allowing comfortable movement."],
      ["Half canvas or full canvas", "A canvas is an internal layer that supports the front of the jacket. A full canvas runs through the chest and lapel for the cleanest roll and a coat that settles with the wearer over time; a half canvas supports the chest. Both are offered, with fixed stitching prices of ₹12,500 (half canvas) and ₹20,000 (full canvas) per jacket. Fabric is not included."],
      ["Cloth chosen for Bengaluru", "Weight, weave and breathability matter in a warm city. Fresco, high-twist wool, lightweight worsted, linen blends and seasonally appropriate Indian cloth are considered alongside colour — and your own fabric is assessed before anything is cut."],
      ["A useful long-term wardrobe", "A commission should work with the shirts, shoes and occasions already in your life. We help decide whether a navy two-piece, charcoal business suit or separate jacket creates the most value."],
    ],
    faqs: [
      ["How much does a bespoke suit cost in Bangalore?", "Stitching is a fixed charge per garment, and a two-piece suit means the jacket and the trouser together: a Two-piece Suit — Half Canvas is ₹12,500 and a Two-piece Suit — Full Canvas is ₹20,000. Those are not jacket-only prices. A separate Trouser is ₹2,000 and a Handmade Trouser ₹3,000 for a trouser commissioned on its own, and a Waistcoat is ₹3,500 as its own garment. All prices are for stitching only; fabric is not included."],
      ["How long does a bespoke suit take?", "A standard suit is planned at around 15 days and a full-canvas suit at around 30 days. These timelines are agreed at consultation and are not unconditional guarantees."],
      ["How many fittings are needed?", "Most commissions involve an initial consultation and measurements followed by a trial fitting. Additional refinement is arranged when the garment or posture requires it."],
      ["Can I bring my own fabric?", "Yes. You bring or share the cloth, we assess its suitability, quantity and condition, then the design and charges are agreed. Defects, shrinkage and colour variation inherent in customer-supplied fabric are outside our control."],
    ],
  },
  {
    slug: "overcoats-bangalore",
    image: "/images/overcoat-on-stand.jpg",
    imageAlt: "Camel tailored overcoat with flap pockets on a headless wooden tailor's stand",
    name: "Overcoats",
    short: "Bespoke overcoats cut to your measurements in half canvas or full canvas. Fixed stitching: Half Canvas Overcoat ₹16,000, Full Canvas Overcoat ₹25,000. Fabric not included.",
    title: "Bespoke Overcoats in Bangalore",
    description: "Bespoke overcoats in Bangalore. Fixed stitching: half canvas ₹16,000, full canvas ₹25,000. Fabric not included. Private home or office fittings.",
    eyebrow: "Outerwear, cut to measure",
    lead: "An overcoat is the garment that frames everything beneath it. We cut it to your measurements and posture — single-breasted, double-breasted or Chesterfield — so it sits cleanly over a suit and keeps its line season after season.",
    includes: [
      "Private style consultation at your home or office",
      "Single-breasted, double-breasted and Chesterfield directions",
      "Collar and lapel options discussed with you",
      "Length and fit planned around your wardrobe",
      "Cloth assessed for weight, warmth and drape",
      "Half canvas or full canvas construction, priced separately",
      "Lining and detailing agreed before cutting",
      "Trial fitting and final refinement",
    ],
    sections: [
      ["Silhouettes with intent", "A single-breasted overcoat is the quieter choice; a double-breasted cut carries more presence. A Chesterfield sits between the two — formal enough for business, relaxed enough for the evening. We recommend the direction that suits how you will actually wear it."],
      ["Collar, lapel and length", "Notch, peak or velvet collar; lapel width and button stance change the coat's character entirely. Length is planned against your build and the garments it will cover — too short reads as a jacket, too long overwhelms the frame."],
      ["Cloth for Bengaluru winters and beyond", "Weight and weave decide warmth and drape. Camel hair, cashmere blends, melton wool and tweeds each behave differently; your fabric is assessed for weight, weave and quantity before anything is cut, and sourcing options are discussed where needed."],
      ["Half canvas or full canvas", "A canvas shapes the front of the coat. A full canvas runs through the entire front for the most structured, long-wearing line; a half canvas supports the chest and keeps the coat lighter. Both are offered at fixed stitching prices — Half Canvas Overcoat ₹16,000 and Full Canvas Overcoat ₹25,000. Fabric is not included."],
      ["Fitted over your wardrobe", "An overcoat is measured over the suit or sweater it will actually cover, so the shoulder and chest have room without excess. The trial fitting checks that balance before final detailing."],
    ],
    faqs: [
      ["How much does a bespoke overcoat cost?", "Stitching is a fixed charge: a Half Canvas Overcoat is ₹16,000 and a Full Canvas Overcoat is ₹25,000. All prices are for stitching only. Fabric is not included."],
      ["How long does an overcoat take?", "The schedule is agreed with you at consultation, once the cloth, construction and fitting plan are confirmed. We do not publish a fixed timeline for overcoats."],
      ["Should I choose half canvas or full canvas?", "Full canvas is built through the whole front for the most structure and longevity; half canvas supports the chest and is lighter. We will advise at consultation, and each has its own fixed stitching price."],
      ["Which overcoat style should I choose?", "It depends on how you will wear it. Single-breasted is the most versatile; double-breasted carries more formality; a Chesterfield suits business and evening alike. We will advise at the consultation."],
      ["Can I bring my own fabric?", "Yes. You bring or share the cloth, we assess its suitability, quantity and condition, then the design and charges are agreed. Defects, shrinkage and colour variation inherent in customer-supplied fabric are outside our control."],
      ["Can an overcoat be made for women?", "Yes. Women's overcoats are measured and fitted through the same private consultation process. Pricing and timelines are confirmed at consultation."],
    ],
  },
  {
    slug: "made-to-measure-bangalore",
    image: "/images/shirt.jpg",
    imageAlt: "Ivory bespoke dress shirt with a spread collar and double cuffs on a headless tailoring form",
    imageCredit: "Reference illustration — not an Aurum Bespoke commission",
    name: "Made-to-Measure",
    short: "Personalised shirts and tailored garments adjusted to your measurements, preferences and intended use. Shirt stitching is a fixed ₹1,500, fabric not included.",
    title: "Made-to-Measure Tailoring in Bangalore",
    description: "Made-to-measure tailoring in Bangalore with doorstep measurements, fabric assessment and a refined fit. Shirt stitching ₹1,500; fabric not included.",
    eyebrow: "Precision for daily wear",
    lead: "Made-to-measure adapts a proven base pattern using your measurements and fit preferences. It is an efficient route to consistent shirts, trousers and tailored staples without relying on retail sizing.",
    includes: [
      "At-home or office appointment",
      "Collar, cuff and silhouette choices",
      "Measured shirt and trouser proportions",
      "Your fabric assessed, or sourcing options discussed",
      "Trial fitting and post-delivery alteration",
      "Repeat-order measurement record",
    ],
    sections: [
      ["Beyond a size label", "Neck, shoulder, sleeve, chest, waist and garment length are considered together. The result is designed to avoid the compromises common in standard small, medium or large sizing."],
      ["Details with a purpose", "A collar should sit correctly under a jacket; a cuff should meet the wrist at the intended point. We guide these choices around your wardrobe rather than adding decoration for its own sake."],
      ["Built for repetition", "Once fit has been refined, the same measurement logic can support future shirts and wardrobe additions. Changes in posture or body shape can be recorded at the next appointment."],
      ["Doorstep convenience", "Consultation, fabric assessment and measuring can happen at your home or office when the atelier confirms the appointment within the target service area."],
    ],
    faqs: [
      ["What is the difference between bespoke and made-to-measure?", "A bespoke or made-to-measure route is selected for the garment. Individual drafting or adaptation of a proven pattern is discussed at consultation, alongside fittings and construction."],
      ["How much do made-to-measure shirts cost?", "Shirt stitching is a fixed ₹1,500. All prices are for stitching only. Fabric is not included."],
      ["How long does a shirt take?", "A shirt is planned at around 10 days, agreed at consultation and confirmed before work begins."],
      ["Can you keep my measurements for later orders?", "Yes. Measurements and fit preferences can guide repeat work, with a fresh check recommended because bodies, posture and preferences change."],
      ["Do you visit offices in Bangalore?", "Yes. Office consultations are offered by appointment when the location is within the confirmed target service area or otherwise arranged with the atelier."],
    ],
  },
  {
    slug: "wedding-suits-bangalore",
    image: "/images/wedding-suit.jpg",
    imageAlt: "Ivory three-piece wedding suit with peak lapels on a headless tailoring form",
    imageCredit: "Reference illustration — not an Aurum Bespoke commission",
    name: "Wedding Suiting",
    short: "Suits, tuxedos and coordinated ceremonial wardrobes for grooms, families and wedding parties, planned around 30 days for group orders.",
    title: "Wedding Suits in Bangalore | Bespoke Groom Tailoring",
    description: "Plan bespoke wedding suits in Bangalore for grooms and families, with private fittings, coordinated styling and delivery scheduled around your ceremonies.",
    eyebrow: "Tailoring for the ceremony",
    lead: "Wedding tailoring has to look composed in person, move comfortably through a long day and photograph well from every angle. We plan the cloth, silhouette and fitting calendar around the event—not the other way round.",
    includes: [
      "Groom style and occasion consultation",
      "Suits, tuxedos and sherwani coordination",
      "Family and wedding-party planning",
      "Your fabric assessed, with accessory guidance",
      "Fitting schedule aligned to event dates",
      "Final pressing and doorstep delivery",
    ],
    sections: [
      ["Begin with the setting", "Venue, time of day, dress code and ceremony format shape the right answer. A daytime garden ceremony asks something different of cloth and colour than an evening ballroom reception."],
      ["Coordinate without matching blindly", "The groom should remain distinct while belonging to the wider visual story. We can align lapels, cloth tones, waistcoats or accessories across family and wedding-party commissions."],
      ["Plan for Indian celebrations", "Multiple functions may call for different levels of formality. We help build a sequence across suits, tuxedos, sherwanis and kurtas rather than treating every event as a separate purchase."],
      ["Protect the timeline", "Wedding group orders are planned at approximately 30 calendar days, and embroidered garments can take longer still. Early consultation leaves room for selection, trial, refinement and coordinated group work without rushed decisions."],
    ],
    faqs: [
      ["When should I order a wedding suit in Bangalore?", "As early as practical, especially for group orders or embroidered garments. Wedding group orders are planned at approximately 30 calendar days; we confirm a realistic fitting and delivery schedule against your event dates at consultation."],
      ["Can you tailor for the groom’s family?", "Yes. Aurum Bespoke coordinates commissions for grooms, family members and wedding parties, and can collaborate with planners and stylists."],
      ["Do you make tuxedos and sherwanis?", "Yes. Wedding commissions can include bespoke suits, tuxedos, sherwanis, shirts and kurtas, depending on the ceremonies. A Sherwani is a fixed ₹13,500 for stitching and a Kurta ₹2,500; fabric is not included. A Tuxedo is charged at the same rate as a two-piece suit of the same construction — ₹12,500 half canvas or ₹20,000 full canvas."],
    ],
  },
  {
    slug: "corporate-wardrobe-bangalore",
    name: "Corporate Wardrobe",
    image: "/images/atelier-studio.jpg",
    imageAlt: "Suit jackets on wooden tailor's stands in a bright studio, with a camel overcoat at the edge of frame",
    short: "Consistent personal wardrobes and tailored team uniforms for leaders, hospitality teams and premium businesses.",
    title: "Corporate Wardrobe Tailoring in Bangalore",
    description: "Build a tailored corporate wardrobe in Bangalore, from executive suits and shirts to consistent uniforms for hospitality and premium service teams.",
    eyebrow: "A considered house style",
    lead: "Corporate tailoring is not simply a logo on a garment. Fit, cloth durability, movement, care and repeatability have to work together for an individual executive or an entire client-facing team.",
    includes: [
      "Executive wardrobe consultation",
      "Role and workplace needs review",
      "Team measurement planning",
      "Repeatable cloth and trim standards",
      "Alteration and replacement support",
      "Doorstep office appointments",
    ],
    sections: [
      ["Wardrobes for real schedules", "Travel, long meetings, climate and frequency of wear determine useful cloth and garment combinations. The aim is fewer pieces that work harder together."],
      ["Consistency across teams", "For hospitality and service businesses, we establish a controlled visual language while making sure each garment is measured for the person wearing it."],
      ["Cloth that survives the job", "Uniform programmes need cloth that holds its appearance through repeated wear and laundering. We discuss care requirements honestly before a standard is set."],
      ["Measured once, repeated reliably", "Individual measurements are recorded so that repeat orders and new joiners can be fitted to the same standard without starting from scratch."],
    ],
    faqs: [
      ["Can appointments happen at our office?", "Yes. Team and executive consultations can be arranged at an office by appointment, subject to confirmed service coverage."],
      ["Is there a minimum order?", "Order scope depends on the garment and programme. Contact the atelier with your team size, roles and timeline for a specific proposal."],
      ["How is a corporate programme priced?", "Each programme is quoted after we understand the garments, cloth and quantities involved. Our fixed stitching prices apply per garment — for example a Two-piece Suit — Half Canvas is ₹12,500 including jacket and trouser, a separate Trouser ₹2,000 and a Shirt ₹1,500 — and fabric is not included."],
    ],
  },
  {
    slug: "womens-bespoke-formalwear-bangalore",
    image: "/images/womens-blazer-dress-form.jpg",
    imageAlt: "Grey herringbone tailored blazer on a women's dress form",
    name: "Women's Bespoke Formalwear",
    short: "Bespoke women's suits, tailored blazers, trousers and formal separates, measured and fitted with the same rigour as our menswear.",
    title: "Women's Bespoke Formal Wear in Bangalore",
    description: "Bespoke women's formalwear in Bangalore: tailored suits, blazers and trousers, measured and fitted at your home or office. Pricing confirmed at consultation.",
    eyebrow: "The same discipline, cut for her",
    lead: "A tailored jacket that follows the shoulder, trousers that balance correctly, and a suit that holds its line through a full working day. Women's formal tailoring is planned around individual posture, proportion and cloth.",
    includes: [
      "Private consultation at your home or office",
      "Individual body and posture assessment",
      "Your fabric assessed, or sourcing options discussed",
      "Collar, lapel, closure and lining choices",
      "Trial fitting and final refinement",
      "Repeat-order measurement record",
    ],
    sections: [
      ["Women's bespoke suits", "A two- or three-piece suit cut to your measurements rather than graded from a block. Shoulder line, sleeve pitch, waist suppression and jacket length are all decided around your build and how you will wear it."],
      ["Tailored formal blazers", "A blazer is the hardest-working piece in a formal wardrobe. We cut it to work over shirts and knits, to sit correctly when buttoned and to keep its shape through long days — whether single-breasted, double-breasted or collarless."],
      ["Tailored trousers and formal separates", "Trousers, waistcoats and skirts cut to the same measurement record as your jackets, so separates coordinate instead of merely matching. Rise, break and hem are decided with the shoes you actually wear."],
      ["Corporate and professional wear", "For client-facing roles, boardrooms and formal workplaces, we build wardrobes where each piece works with the others. The aim is fewer garments that carry more occasions, measured once and repeated reliably."],
      ["Occasion formal tailoring", "Receptions, engagements, formal dinners and ceremonies call for cloth and construction chosen for the event. We plan silhouette and colour around the occasion without making the garment a single-use piece."],
      ["What we confirm at consultation", "Fit, cloth, construction, detailing and the delivery schedule are all agreed with you personally. Pricing and timelines for women's commissions are confirmed at consultation — we do not publish figures we have not approved."],
    ],
    faqs: [
      ["Do you make bespoke tailoring for women?", "Yes. Women's bespoke formalwear — suits, tailored blazers, trousers and formal separates — is measured and fitted through the same private consultation process as our menswear, at your home or office across Bengaluru."],
      ["How much does women's bespoke formalwear cost?", "Pricing for women's commissions is confirmed at consultation once the garment, construction and detailing are agreed. All prices are for stitching only; fabric is not included."],
      ["How long does a women's commission take?", "Timelines are agreed at consultation and confirmed before work begins, because they depend on the garment, the cloth and the fitting schedule."],
      ["Can I bring my own fabric?", "Yes. You bring or share the cloth, we assess its suitability, quantity and condition, then the design and charges are agreed. Defects, shrinkage and colour variation inherent in customer-supplied fabric are outside our control."],
      ["Do you make occasion and wedding formalwear for women?", "Yes. We cut formal tailoring for receptions, engagements, ceremonies and corporate occasions. Share the event details and we will plan the silhouette, cloth and fitting schedule around them."],
    ],
  },
];

export type LocationPage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
};

export const LOCATION_PAGES: LocationPage[] = [
  {
    slug: "koramangala",
    name: "Koramangala",
    title: "Bespoke Tailor in Koramangala, Bangalore",
    description: "Enquire about a private bespoke tailoring appointment in Koramangala. Service availability and the appointment location are confirmed individually.",
    intro: "Koramangala appointments are arranged across Bengaluru subject to availability. The home or office visit must be confirmed before the appointment is agreed.",
  },
  {
    slug: "indiranagar",
    name: "Indiranagar",
    title: "Bespoke Suits in Indiranagar, Bangalore",
    description: "Enquire about private bespoke suit appointments in Indiranagar. Service availability and the appointment location are confirmed individually.",
    intro: "Indiranagar appointments are arranged across Bengaluru subject to availability. The home or office visit must be confirmed before the appointment is agreed.",
  },
  {
    slug: "whitefield",
    name: "Whitefield",
    title: "Custom Suits in Whitefield, Bangalore",
    description: "Enquire about private tailoring in Whitefield. Visits outside the regular target area require special-arrangement confirmation.",
    intro: "Whitefield appointments are arranged subject to availability and are not a standing doorstep commitment. Any visit must be confirmed individually before an appointment is agreed.",
  },
];

export type JournalPage = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  image?: string;
  imageAlt?: string;
  datePublished?: string;
  answer: string;
  sections: [string, string][];
  takeawayTitle: string;
  takeawayText: string;
};

export const JOURNAL_PAGES: JournalPage[] = [
  {
    slug: "bespoke-suit-cost-bangalore",
    title: "How Much Does a Bespoke Suit Cost in Bangalore?",
    metaTitle: "How Much Does a Bespoke Suit Cost in Bangalore? | Guide",
    description: "What bespoke suit pricing in Bangalore covers: fixed stitching charges, half canvas versus full canvas, and why fabric is separate.",
    answer: "Aurum Bespoke charges fixed stitching prices: ₹12,500 for a Two-piece Suit — Half Canvas and ₹20,000 for a Two-piece Suit — Full Canvas, each covering the jacket and the trouser together. A separate Trouser is ₹2,000 and a Handmade Trouser ₹3,000 for a trouser commissioned on its own. These prices cover stitching only; fabric is not included, so the cloth you choose or bring is the main variable in the total cost.",
    sections: [
      ["What changes the price", "The largest variables are cloth, internal construction and labour. A lightweight worsted and a rare luxury fibre do not carry the same material cost. Full-canvas work takes more structure and time than a standard build. Functional buttonholes, unusual design requests and the complexity of the commission also affect the brief."],
      ["Compare the full specification", "Ask whether a quote includes cloth, a trial fitting, the complimentary post-delivery alteration, canvas construction and finishing. Comparing only headline prices can place fundamentally different garments next to each other. A useful quote explains exactly what is being made."],
      ["Choose around use, not status", "The right spend depends on frequency of wear, climate, occasion and how the suit complements your wardrobe. A dependable navy business suit may create more value than a fragile statement cloth. Consultation should narrow decisions rather than push the most expensive option."],
      ["How Aurum Bespoke quotes", "After discussing use and fit, the atelier assesses your fabric or shows suitable cloth options and explains the construction choices. You receive a clear quotation before committing. For a current quote, book a private consultation at your home or office in Bengaluru."],
    ],
    takeawayTitle: "Before comparing quotes",
    takeawayText: "Ask each tailor to state what the price includes: cloth, construction, fittings, finishing and post-delivery alteration terms. Compare like-for-like specifications, not just the headline amount.",
  },
  {
    slug: "bespoke-vs-made-to-measure",
    title: "Bespoke vs Made-to-Measure: What’s the Difference?",
    metaTitle: "Bespoke vs Made-to-Measure: What Is the Difference?",
    description: "Learn the practical difference between bespoke and made-to-measure tailoring, from pattern development and fittings to choice, fit and ideal use in Bangalore.",
    answer: "Aurum Bespoke uses individual drafting or an adapted proven pattern depending on the garment and commission. Made-to-measure generally modifies an established base pattern using personal measurements. Both routes are fitted around the wearer.",
    sections: [
      ["The starting pattern", "A bespoke cutter develops the garment around the individual. Made-to-measure begins with a house block in a nearby size and adjusts defined points. This difference affects how much control the maker has over posture and proportion."],
      ["Fittings and refinement", "Bespoke commonly uses a trial stage to inspect balance, collar, chest, sleeve pitch and trouser line before final finishing. Made-to-measure often uses fewer intermediate stages. The right route depends on the garment and degree of correction needed."],
      ["Choice is not the only distinction", "Buttons and linings are visible choices, but pattern and construction matter more. A long menu of custom options does not by itself make a garment bespoke. Ask how the pattern is created and how fit is tested."],
      ["Which should you choose", "Choose the route that suits the garment, fit requirements and intended use. Aurum Bespoke explains whether individual drafting or adaptation of a proven pattern is appropriate during consultation."],
    ],
    takeawayTitle: "Questions to ask before choosing",
    takeawayText: "Ask whether your pattern is drafted individually or adapted from a house block, how many fittings are planned, what construction is included, and how one complimentary post-delivery alteration and any additional alterations are handled.",
  },
  {
    slug: "best-suit-fabrics-bangalore-weather",
    title: "Best Suit Fabrics for Bangalore Weather",
    metaTitle: "Best Suit Fabrics for Bangalore Weather | Tailor Guide",
    description: "A practical guide to breathable suit fabrics for Bangalore weather, including high-twist wool, fresco, lightweight worsted, linen and useful blends for men.",
    answer: "For Bengaluru, breathable high-twist wool and open-weave fresco are versatile suit choices. Lightweight worsted is polished for business, while linen and wool-linen blends suit relaxed occasions. Construction and lining influence comfort as much as fibre.",
    sections: [
      ["High-twist wool", "High-twist yarn can create cloth that resists creasing, releases heat and travels well. It is a strong option for frequently worn business suits and clients moving between outdoor warmth and air-conditioned rooms."],
      ["Fresco and open weaves", "An open weave allows greater air movement and often has a dry handle. Fresco can look slightly more textured than a smooth worsted, making it useful when comfort and recovery matter more than a glossy surface."],
      ["Linen and blends", "Linen breathes well and its natural creasing is part of its character. Wool-linen or linen-silk blends can soften that informality. These cloths work particularly well for daytime events and relaxed separate jackets."],
      ["Look beyond fabric weight", "A very light but tightly woven cloth may feel warmer than expected. Lining, canvas and trouser cut also affect airflow. Select the whole garment system with a tailor, not a swatch number in isolation."],
      ["Bringing your own cloth", "If you are supplying the fabric yourself, share the details before your consultation so it can be assessed for weight, weave, quantity and condition. Acceptance depends on that assessment, and defects, shrinkage or colour variation inherent in the cloth are outside our control."],
    ],
    takeawayTitle: "Choose the cloth in context",
    takeawayText: "Consider where and when you will wear the suit, how formal it should look, and whether you are comfortable with natural creasing. Compare actual swatches and discuss lining and construction as well as fibre.",
  },
  {
    slug: "wedding-suit-guide-indian-grooms",
    title: "Wedding Suit Guide for Indian Grooms",
    metaTitle: "Wedding Suit Guide for Indian Grooms in Bangalore",
    description: "Plan an Indian groom’s wedding wardrobe across ceremonies, from bespoke suits and tuxedos to sherwanis, fitting timelines, cloth and coordination.",
    answer: "Start with the calendar, venues and dress codes for every function. Decide where a suit, tuxedo, sherwani or kurta belongs, then coordinate colour and formality without making each outfit identical. Protect enough time for fittings.",
    sections: [
      ["Map every function", "List the ceremony, reception, cocktail evening and smaller gatherings with time and venue. This reveals where black tie, a lighter daytime suit, sherwani or relaxed ethnic tailoring makes sense."],
      ["Coordinate with the wedding", "Use the event palette as context rather than copying it literally. Texture, pocket details or accessories can connect the groom to the wider setting while preserving a distinct silhouette."],
      ["Fit for movement and photography", "A wedding outfit must allow sitting, greeting, dancing and long hours. During the trial, test normal movement. Clean shoulder and trouser lines also matter in photographs from angles you cannot control."],
      ["Build a realistic timeline", "Wedding group orders are planned at approximately 30 calendar days, and embroidery needs additional time on top. Begin early enough for cloth selection, measuring, trial and final adjustments. Aurum Bespoke confirms the schedule against actual event dates before work begins."],
    ],
    takeawayTitle: "Set the schedule from the event date",
    takeawayText: "Share every ceremony date, outfit and wearer at the first discussion. Agree on cloth selection and fitting dates early, and allow extra time for group orders and embroidered garments.",
  },
  {
    slug: "choosing-your-first-bespoke-suit",
    title: "Choosing Your First Bespoke Suit",
    metaTitle: "Choosing Your First Bespoke Suit | Aurum Bespoke",
    description: "A practical guide to choosing a first bespoke suit in Bangalore: cloth, construction, colour, fit and the questions worth asking before commissioning.",
    image: "/images/jacket-on-stand.jpg",
    imageAlt: "Black bespoke suit jacket on a headless tailoring stand",
    datePublished: "2026-12-26",
    answer: "Your first bespoke suit should solve a real part of your wardrobe. For most clients, that means a two-piece suit in a dependable colour, a suitable cloth for Bengaluru's climate and a construction level matched to how often it will be worn.",
    sections: [
      ["Start with how you will wear it", "Identify the settings the suit must handle: client meetings, formal work events, weddings or frequent travel. Frequency and season should guide the cloth and colour more strongly than novelty or a trend."],
      ["Choose one versatile base", "A navy or medium charcoal two-piece is usually easier to repeat than a very light or strongly patterned cloth. Trousers and a jacket are priced separately, and a waistcoat is an optional third piece rather than part of every suit."],
      ["Discuss construction honestly", "A half-canvas or full-canvas jacket is selected for the commission and reflected in the agreed stitching charge and timeline. Ask what is included, but do not choose construction from a label alone; the final decision should follow the cloth, use and budget."],
      ["Use the fitting to check function", "The trial should test sitting, reaching, shoulder balance, sleeve position and trouser break. A garment that looks composed but restricts normal movement has not been finished around the actual wearer."],
    ],
    takeawayTitle: "A useful first commission",
    takeawayText: "Bring an occasion, a clear set of work or wardrobe needs and one or two cloth preferences to the consultation. The tailor can then confirm the construction, fitting schedule and complete quotation before work begins.",
  },
];

/* ------------------------------------------------------------------ */
/* GOOGLE REVIEWS — genuine source only, never fabricated.              */
/* ------------------------------------------------------------------ */

/**
 * Review content shown on this site comes exclusively from the `reviews`
 * table, which is populated by the daily refresh job using the official
 * Google Business Profile API. Nothing is hand-written or invented.
 *
 * If no reviews are present the site shows an honest link to the Google
 * profile instead of placeholder testimonials, and no AggregateRating
 * structured data is emitted.
 */
export const REVIEWS = {
  googleProfileUrl: CONFIG.googleBusinessProfile,
  emptyMessage:
    "No reviews have been mirrored from our Google Business Profile yet, so no review text is displayed. The link below goes directly to that profile, where every review is published by the reviewer.",
  linkLabel: "Read reviews on Google",
  /** Minutes to cache the public review feed at the edge. */
  cacheMinutes: 60,
};

export const FOOTER_SERVICES = [
  { label: "Bespoke Suits", href: "/services/bespoke-suits-bangalore" },
  { label: "Made-to-Measure", href: "/services/made-to-measure-bangalore" },
  { label: "Overcoats", href: "/services/overcoats-bangalore" },
  { label: "Wedding Suiting", href: "/services/wedding-suits-bangalore" },
  { label: "Women's Bespoke Formalwear", href: "/services/womens-bespoke-formalwear-bangalore" },
  { label: "Corporate Wardrobe", href: "/services/corporate-wardrobe-bangalore" },
] as const;

export const FOOTER_AREAS = [
  { label: "Koramangala", href: "/locations/koramangala" },
  { label: "Indiranagar", href: "/locations/indiranagar" },
  { label: "Whitefield", href: "/locations/whitefield" },
  { label: "All service areas", href: "/#contact" },
] as const;

export const FOOTER_GUIDES = JOURNAL_PAGES.map((j) => ({ label: j.title, href: `/journal/${j.slug}` }));

/**
 * Fixed stitching prices relevant to each service page (keys into PRICES).
 * A slug absent from this map has no listed price and is presented as
 * "confirmed at consultation" — never given an invented number.
 */
export const SERVICE_PRICE_KEYS: Record<string, string[]> = {
  "bespoke-suits-bangalore": ["two-piece-suit-half-canvas", "two-piece-suit-full-canvas", "waistcoat", "handmade-trouser", "trouser"],
  "overcoats-bangalore": ["half-canvas-overcoat", "full-canvas-overcoat"],
  "made-to-measure-bangalore": ["shirt"],
  "wedding-suits-bangalore": ["sherwani", "tuxedo-half-canvas", "tuxedo-full-canvas", "two-piece-suit-half-canvas", "two-piece-suit-full-canvas", "bundi", "kurta", "waistcoat"],
  "corporate-wardrobe-bangalore": ["two-piece-suit-half-canvas", "two-piece-suit-full-canvas", "trouser", "shirt"],
};
