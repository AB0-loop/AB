// Single source of truth for all site content & configuration.
//
// ACCURACY RULES ENFORCED HERE (business-approved facts only):
//  * Only the five approved starting prices appear anywhere on the site.
//  * Only the six approved delivery timelines appear anywhere on the site.
//  * No half-canvas construction is offered or mentioned.
//  * No unsupported handmade / hand-finished claims are made.
//  * The customer-supplied fabric policy is stated in full, including the
//    disclosure about inherent defects, shrinkage and colour variation.
//  * Reference photography is never presented as Aurum's own work.

import { SITE_URL } from "./public-config";

export { SITE_URL };

export const CONFIG = {
  brand: "Aurum Bespoke",
  founder: "Mohammed Ghouse",
  coFounder: "Mohammed Usman e Ghani",
  tagline: "Fit That Speaks Before You Do",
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
/* PRICING — business-approved starting prices ONLY.                   */
/* ------------------------------------------------------------------ */

export type PriceLine = {
  key: string;
  label: string;
  from: number;
  /** What this approved figure covers. */
  note: string;
};

/**
 * The only rupee figures published anywhere on this website.
 * Source: business-approved starting-price baseline supplied by the owner.
 * Anything not listed here is quoted individually after consultation and must
 * NEVER be given an invented number.
 */
export const PRICES: PriceLine[] = [
  { key: "business-suits", label: "Business suits", from: 15000, note: "Two and three-piece business suiting" },
  { key: "tuxedos", label: "Tuxedos", from: 13500, note: "Evening and black-tie tailoring" },
  { key: "sherwanis", label: "Classic sherwanis", from: 13500, note: "Classic sherwani, excluding elaborate embroidery" },
  { key: "shirts", label: "Shirts", from: 1200, note: "Made-to-measure shirts" },
  { key: "kurtas", label: "Kurtas", from: 1500, note: "Kurta tailoring" },
];

export const PRICE_DISCLAIMER =
  "Starting prices for the garment categories shown. Your final quotation follows consultation and depends on the cloth, construction, detailing and complexity of the commission.";

/** Indian numbering, no decimals — the way a client reads a rate. */
export function formatINR(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}

/** "Bespoke commissions from ₹15,000" — the approved premium phrasing. */
export function startingPrice(amount: number): string {
  return `Bespoke commissions from ${formatINR(amount)}`;
}

/* ------------------------------------------------------------------ */
/* TIMELINES — business-approved, indicative, never a guarantee.        */
/* ------------------------------------------------------------------ */

export type TimelineLine = { label: string; days: number };

export const TIMELINES: TimelineLine[] = [
  { label: "Standard suit", days: 15 },
  { label: "Full-canvas suit", days: 30 },
  { label: "Tuxedo", days: 15 },
  { label: "Sherwani", days: 15 },
  { label: "Shirt", days: 10 },
  { label: "Wedding group orders", days: 30 },
];

export const TIMELINE_DISCLAIMER =
  "These are indicative timelines agreed at consultation, not unconditional guarantees. Embroidery, group orders, cloth availability and fitting schedules can extend them. Your delivery date is confirmed personally before work begins.";

/* ------------------------------------------------------------------ */
/* CUSTOMER-SUPPLIED FABRIC POLICY — must be stated in full.            */
/* ------------------------------------------------------------------ */

export const FABRIC_POLICY = {
  heading: "Bringing your own fabric",
  intro:
    "Aurum Bespoke works with the cloth you bring or share with us. Before anything is cut, the fabric is assessed so that both sides know exactly what the commission involves.",
  steps: [
    {
      title: "You bring or share the fabric",
      desc: "Bring your cloth to the consultation, or share details and photographs in advance so we can advise before you travel with it.",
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
  image: string;
  alt: string;
  /** Approved starting price, where one exists. Never invented. */
  priceFrom?: number;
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
    blurb:
      "Two and three-piece suits in single- and double-breasted cuts — engineered for presence in every room you enter.",
    image: "/images/business-suit.jpg",
    alt: "Grey three-piece suit on a dress form — reference for bespoke business suiting",
    priceFrom: 15000,
    timelineDays: 15,
    href: "/services/bespoke-suits-bangalore/",
  },
  {
    id: "wedding-suits",
    name: "Wedding Suits",
    tagline: "The ceremony",
    blurb:
      "Ceremonial tailoring for the groom — cut for comfort, movement and the photographs that last a lifetime.",
    image: "/images/wedding-suit.jpg",
    alt: "White embroidered sherwani with covered buttons and a maroon pocket square — reference for wedding and ceremonial tailoring",
    timelineDays: 30,
    href: "/services/wedding-suits-bangalore/",
  },
  {
    id: "tuxedos",
    name: "Tuxedos",
    tagline: "After dark",
    blurb:
      "Black-tie eveningwear with satin lapels and a quiet, commanding silhouette, built for receptions and formal dinners.",
    image: "/images/tuxedo.jpg",
    alt: "Black tuxedo with bow tie on a dress form — reference for bespoke eveningwear",
    priceFrom: 13500,
    timelineDays: 15,
    href: "/services/wedding-suits-bangalore/",
  },
  {
    id: "overcoats",
    name: "Overcoats",
    tagline: "The outer layer",
    blurb:
      "Single-breasted, double-breasted and Chesterfield overcoats cut to your measurements — quoted at consultation.",
    image: "/images/overcoat.jpg",
    alt: "Herringbone wrap overcoat on a dress form — reference for bespoke overcoat silhouettes",
    href: "/services/overcoats-bangalore/",
  },
  {
    id: "sherwanis",
    name: "Sherwanis",
    tagline: "Regal occasion",
    blurb:
      "Classic sherwanis with the embroidery and detailing planned around your ceremony, cut to a modern fit.",
    image: "/images/sherwani.jpg",
    alt: "Embroidered ivory sherwani placket with covered buttons and bead necklaces — reference for bespoke sherwanis",
    priceFrom: 13500,
    timelineDays: 15,
    href: "/services/wedding-suits-bangalore/",
  },
  {
    id: "bandhgala-jodhpuri",
    name: "Bandhgala & Jodhpuri",
    tagline: "The closed collar",
    blurb:
      "Bandhgala, Jodhpuri and Nehru jackets — structured, closed-collar formalwear for ceremonies and formal Indian occasions.",
    image: "/images/bandhgala.jpg",
    alt: "Red silk traditional jacket with gold embroidery and covered buttons — reference for a bandhgala commission",
  },
  {
    id: "shirts",
    name: "Shirts",
    tagline: "Everyday elegance",
    blurb:
      "Made-to-measure shirts with a collar, cuff and drape that are yours alone, recorded for repeat orders.",
    image: "/images/tailored-shirt.jpg",
    alt: "Striped dress-shirt cuff and button detail — reference for bespoke shirting",
    priceFrom: 1200,
    timelineDays: 10,
    href: "/services/made-to-measure-bangalore/",
  },
  {
    id: "kurtas-achkans",
    name: "Kurtas & Achkans",
    tagline: "Festive classic",
    blurb:
      "Kurtas, achkans and ethnic tailoring for festive days, intimate celebrations and long ceremonies.",
    image: "/images/kurta.jpg",
    alt: "Hand buttoning a patterned kurta with a mandarin collar — reference for bespoke ethnic tailoring",
    priceFrom: 1500,
  },
  {
    id: "blazers-trousers-waistcoats",
    name: "Blazers, Trousers & Waistcoats",
    tagline: "The separates",
    blurb:
      "Tailored blazers, trousers and waistcoats that work with what you already own — built as separates, not an afterthought.",
    image: "/images/blazer-jacket-front.jpg",
    alt: "Jacket front with a peak lapel on a dress form — reference for tailored blazers and separates",
  },
  {
    id: "corporate-tailoring",
    name: "Corporate Tailoring",
    tagline: "The house style",
    blurb:
      "Unified, branded wardrobes tailored for teams, hotels and premium establishments — repeatable and consistent.",
    image: "/images/corporate-wardrobe.jpg",
    alt: "Coordinated suits on dress forms in an atelier — reference for a corporate wardrobe programme",
    href: "/services/corporate-wardrobe-bangalore/",
  },
  {
    id: "womens-formalwear",
    name: "Women's Bespoke Formalwear",
    tagline: "The same discipline",
    blurb:
      "Bespoke women's suits, tailored blazers and formal separates — measured and fitted with the same rigour as our menswear.",
    image: "/images/womens-bespoke-suit.jpg",
    alt: "Tailored blazer on a dress form — reference for a bespoke women's formalwear commission",
    href: "/services/womens-bespoke-formalwear-bangalore/",
  },
];

/* Suits promoted as the flagship category */
export const SUITS = {
  intro:
    "The suit is our flagship discipline. Every Aurum suit is cut to your measurements and can be built around a full canvas — the internal structure that lets a jacket keep its shape and settle with the wearer over years rather than seasons.",
  details: [
    { title: "Full-canvas construction", desc: "An optional full canvas supports the jacket front through the chest and lapel, giving a cleaner roll and a garment that moulds to you with wear." },
    { title: "Lapel architecture", desc: "Notch, peak or shawl — the lapel line is cut to your build and to the occasion the suit is made for." },
    { title: "Buttonhole & cuff detailing", desc: "Working cuffs and buttonhole placement chosen with you, so the finish matches how the suit will actually be worn." },
    { title: "Your cloth", desc: "Bring your own fabric or discuss sourcing options — either way the cloth is assessed for weight, weave and quantity before anything is cut." },
    { title: "Fit, your way", desc: "Slim, tailored or classic — drawn to your posture and shoulder line, never from a size chart." },
    { title: "Personal monogramming", desc: "Your initials inside the lining, positioned and styled to your preference." },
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
    title: "Consultation",
    desc: "A private conversation — at your home or office across Bengaluru — to understand your occasion, style and wardrobe.",
    icon: "consult",
  },
  {
    no: "02",
    title: "Fabric Assessment",
    desc: "You bring or share your cloth. We assess its suitability, quantity and condition, then agree the design and the charges.",
    icon: "fabric",
  },
  {
    no: "03",
    title: "Measurements",
    desc: "More than twenty precise measurements map your posture and form for an unmistakably personal fit.",
    icon: "measure",
  },
  {
    no: "04",
    title: "Trial",
    desc: "A fitting refines drape and proportion before the garment receives its final detailing.",
    icon: "trial",
  },
  {
    no: "05",
    title: "Final Delivery",
    desc: "Your finished garment is delivered, pressed and ready — with alterations whenever you need them.",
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
    title: "Measured, Not Sized",
    desc: "Twenty-plus measurements, taken standing and moving, because posture decides the fit long before a size chart does.",
  },
  {
    icon: "fabric",
    title: "Your Fabric, Assessed",
    desc: "Bring your own cloth if you wish. We check its weight, weave and quantity first, and say plainly when it will not do the job.",
  },
  {
    icon: "refresh",
    title: "After Delivery",
    desc: "Alteration support continues after delivery, and the date you are given is an estimate we work to, not a promise we hide behind.",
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
  category: "Business" | "Evening" | "Ethnic" | "Cloth";
  image: string;
  alt: string;
  tall?: boolean;
};

export const PORTFOLIO: PortfolioItem[] = [
  { id: "p1", title: "The Grey Three-Piece", category: "Business", tall: true, image: "/images/business-suit.jpg", alt: "Reference: a grey three-piece suit on a dress form" },
  { id: "p2", title: "Ceremony Sherwani in Ivory", category: "Ethnic", image: "/images/wedding-suit.jpg", alt: "Reference: a white embroidered sherwani with covered buttons" },
  { id: "p3", title: "Black-Tie Tuxedo", category: "Evening", tall: true, image: "/images/tuxedo.jpg", alt: "Reference: a black tuxedo with bow tie on a dress form" },
  { id: "p4", title: "Classic Sherwani", category: "Ethnic", image: "/images/sherwani.jpg", alt: "Reference: an embroidered ivory sherwani placket at close range" },
  { id: "p5", title: "Bandhgala Formal", category: "Ethnic", tall: true, image: "/images/bandhgala.jpg", alt: "Reference: a red silk traditional jacket with gold embroidery" },
  { id: "p6", title: "Festive Kurta", category: "Ethnic", image: "/images/kurta.jpg", alt: "Reference: a hand buttoning a patterned kurta" },
  { id: "p7", title: "Cloth & Cuff Detail", category: "Cloth", tall: true, image: "/images/fabric-detail.jpg", alt: "Reference: close-up of a checked wool cloth and sleeve cuff button" },
  { id: "p8", title: "Pattern & Cutting", category: "Cloth", image: "/images/tailoring-atelier.jpg", alt: "Reference: a cutting table with patterns, shears and tailor's chalk" },
];

export const PORTFOLIO_NOTES: Record<string, string> = {
  p1: "A grey three-piece suit is the most useful reference point for a formal business brief; cloth, lapel and button stance are selected for your commission.",
  p2: "An ivory sherwani is the classic ceremony reference; embroidery, buttons and dupatta styling are agreed before work begins.",
  p3: "A peak-lapel tuxedo is a classic black-tie reference; lapel, cloth and fit are chosen for your event.",
  p4: "Sherwani silhouette and dupatta styling are planned around the ceremony, with decoration agreed before work begins.",
  p5: "A bandhgala is a strong option for formal Indian occasionwear. Collar, length and cloth are discussed for the intended event.",
  p6: "A simple kurta is a versatile festive reference; weight and length are chosen for the season and the function.",
  p7: "Cloth weight, weave and cuff detail all affect how a garment sits. Compare real swatches rather than photographs.",
  p8: "Pattern drafting is where proportion is decided. Bring your own cloth and it is assessed before anything is cut.",
};

export const PORTFOLIO_DISCLAIMER =
  "These are licensed reference photographs showing silhouette, cut and cloth direction. They are not photographs of Aurum Bespoke's own commissions, workshop or customers.";

export const SERVICE_AREAS = [
  "Koramangala",
  "Indiranagar",
  "Whitefield",
  "Jayanagar",
  "HSR Layout",
  "MG Road & UB City",
  "Electronic City",
  "Hebbal",
  "Malleshwaram",
  "Sadashivanagar",
  "Yelahanka",
  "JP Nagar",
];

/* FAQ — powers the accordion AND the FAQPage structured data (AEO/SEO). */
export const FAQ = [
  {
    q: "How do I book a consultation?",
    a: "Tap any “Book Consultation” or WhatsApp button, or send your details through the booking form. Our atelier confirms your appointment — usually over WhatsApp — and arranges a visit to your home or office. Appointments are confirmed personally; nothing is booked automatically.",
  },
  {
    q: "Where do you offer consultations?",
    a: "We visit you across Bengaluru at your home or office. Aurum Bespoke does not operate a walk-in showroom — a private location is agreed with you once the appointment is confirmed.",
  },
  {
    q: "How much does a bespoke garment cost?",
    a: "Business suits start from ₹15,000, tuxedos from ₹13,500 and classic sherwanis from ₹13,500. Shirts start from ₹1,200 and kurtas from ₹1,500. Your final quotation follows consultation and depends on the cloth, construction, detailing and complexity of the commission.",
  },
  {
    q: "How long does a bespoke garment take?",
    a: "Indicative timelines are 15 days for a standard suit, 30 days for a full-canvas suit, 15 days for a tuxedo, 15 days for a sherwani and 10 days for a shirt. Wedding group orders are planned at around 30 days. These are agreed at consultation and are not unconditional guarantees — embroidery, cloth availability and fitting schedules can extend them.",
  },
  {
    q: "Can I bring my own fabric?",
    a: "Yes. You bring or share the cloth, we assess its suitability, quantity and condition, then the design and charges are discussed and agreed. Acceptance depends on that assessment. Please note that defects, shrinkage and colour variation inherent in customer-supplied fabric are outside our control.",
  },
  {
    q: "Do you make tailoring for women?",
    a: "Yes. Women's bespoke formalwear — tailored suits, blazers, trousers and formal separates — is measured and fitted with the same process as our menswear. Pricing and timelines are confirmed at consultation.",
  },
  {
    q: "Do you offer Kaketsugi, or invisible fabric reweaving?",
    a: "Not at present. Kaketsugi is a specialist Japanese reweaving technique and we do not currently have the in-house capability or a verified specialist partner for it, so we do not accept reweaving commissions. If that changes we will announce it on the website.",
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
    a: "Alterations are part of the service. Bring the garment back and we’ll refine the fit so it always feels made for you.",
  },
];

export type ServicePage = {
  slug: string;
  name: string;
  /** Licensed reference photograph for this service (never an Aurum commission). */
  image: string;
  imageAlt: string;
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
    image: "/images/business-suit.jpg",
    imageAlt: "Grey three-piece suit on a dress form — reference for bespoke business suiting",
    short: "Individual pattern development, optional full-canvas construction and fittings refined for posture and proportion.",
    title: "Bespoke Suits in Bangalore",
    description: "Commission a bespoke suit in Bangalore from ₹15,000, with private home or office consultations, posture-led measurements, fabric assessment and a trial fitting.",
    eyebrow: "The flagship discipline",
    lead: "A bespoke suit begins with your body rather than a stock block. We study stance, shoulder level, posture and proportion before cloth is cut, then refine the garment through a trial fitting.",
    includes: [
      "Private style consultation at your home or office",
      "20+ point body and posture study",
      "Your fabric assessed, or sourcing options discussed",
      "Optional full-canvas construction",
      "Trial fitting and final refinement",
      "Working cuffs and personal monogramming",
    ],
    sections: [
      ["Cut for the individual", "The pattern is developed for the wearer and adjusted for real posture. This gives the coat a cleaner chest, more natural collar and balanced skirt while allowing comfortable movement."],
      ["Full-canvas construction", "A full canvas is an internal layer that supports the front of the jacket through the chest and lapel. It lets the coat roll cleanly and settle with the wearer over time. It is an option you choose with us, and it is reflected in both the price and the timeline."],
      ["Cloth chosen for Bengaluru", "Weight, weave and breathability matter in a warm city. Fresco, high-twist wool, lightweight worsted, linen blends and seasonally appropriate Indian cloth are considered alongside colour — and your own fabric is assessed before anything is cut."],
      ["A useful long-term wardrobe", "A commission should work with the shirts, shoes and occasions already in your life. We help decide whether a navy two-piece, charcoal business suit or separate jacket creates the most value."],
    ],
    faqs: [
      ["How much does a bespoke suit cost in Bangalore?", "Business suits start from ₹15,000. Your final quotation follows consultation and depends on the cloth you bring or choose, whether you opt for full-canvas construction, and the detailing involved."],
      ["How long does a bespoke suit take?", "A standard suit is planned at around 15 days and a full-canvas suit at around 30 days. These timelines are agreed at consultation and are not unconditional guarantees."],
      ["How many fittings are needed?", "Most commissions involve an initial consultation and measurements followed by a trial fitting. Additional refinement is arranged when the garment or posture requires it."],
      ["Can I bring my own fabric?", "Yes. You bring or share the cloth, we assess its suitability, quantity and condition, then the design and charges are agreed. Defects, shrinkage and colour variation inherent in customer-supplied fabric are outside our control."],
    ],
  },
  {
    slug: "overcoats-bangalore",
    name: "Overcoats",
    image: "/images/overcoat.jpg",
    imageAlt: "Herringbone wrap overcoat on a dress form — reference for bespoke overcoat silhouettes",
    short: "Bespoke overcoats cut to your measurements — single-breasted, double-breasted and Chesterfield directions, quoted at consultation.",
    title: "Bespoke Overcoats in Bangalore",
    description: "Commission a bespoke overcoat in Bangalore — single-breasted, double-breasted and Chesterfield directions, cut to your measurements with private home or office consultations. Quoted at consultation.",
    eyebrow: "Outerwear, cut to measure",
    lead: "An overcoat is the garment that frames everything beneath it. We cut it to your measurements and posture — single-breasted, double-breasted or Chesterfield — so it sits cleanly over a suit and keeps its line season after season.",
    includes: [
      "Private style consultation at your home or office",
      "Single-breasted, double-breasted and Chesterfield directions",
      "Collar and lapel options discussed with you",
      "Length and fit planned around your wardrobe",
      "Cloth assessed for weight, warmth and drape",
      "Lining and construction agreed before cutting",
      "Trial fitting and final refinement",
    ],
    sections: [
      ["Silhouettes with intent", "A single-breasted overcoat is the quieter choice; a double-breasted cut carries more presence. A Chesterfield sits between the two — formal enough for business, relaxed enough for the evening. We recommend the direction that suits how you will actually wear it."],
      ["Collar, lapel and length", "Notch, peak or velvet collar; lapel width and button stance change the coat's character entirely. Length is planned against your build and the garments it will cover — too short reads as a jacket, too long overwhelms the frame."],
      ["Cloth for Bengaluru winters and beyond", "Weight and weave decide warmth and drape. Camel hair, cashmere blends, melton wool and tweeds each behave differently; your fabric is assessed for weight, weave and quantity before anything is cut, and sourcing options are discussed where needed."],
      ["Lining and construction", "A full lining protects the cloth and shapes the fall. Construction is agreed with you at consultation — including whether you want the coat built to the same standard as our suits — and reflected in the quotation."],
      ["Fitted over your wardrobe", "An overcoat is measured over the suit or sweater it will actually cover, so the shoulder and chest have room without excess. The trial fitting checks that balance before final detailing."],
    ],
    faqs: [
      ["How much does a bespoke overcoat cost?", "Overcoats are quoted individually after consultation. The quotation depends on the cloth, construction, lining and detailing you choose — we do not publish a starting figure we have not approved for this garment."],
      ["How long does an overcoat take?", "The production schedule is agreed with you at consultation, once the cloth, construction and fitting plan are confirmed. We do not publish a fixed timeline for overcoats."],
      ["Which overcoat style should I choose?", "It depends on how you will wear it. Single-breasted is the most versatile; double-breasted carries more formality; a Chesterfield suits business and evening alike. We will advise at the consultation."],
      ["Can I bring my own fabric?", "Yes. You bring or share the cloth, we assess its suitability, quantity and condition, then the design and charges are agreed. Defects, shrinkage and colour variation inherent in customer-supplied fabric are outside our control."],
      ["Can an overcoat be made for women?", "Yes. Women's overcoats are measured and fitted through the same private consultation process. Pricing and timelines are confirmed at consultation."],
    ],
  },
  {
    slug: "made-to-measure-bangalore",
    name: "Made-to-Measure",
    image: "/images/tailored-shirt.jpg",
    imageAlt: "Striped dress-shirt cuff and button detail — reference for made-to-measure shirting",
    short: "Personalised shirts and tailored garments adjusted to your measurements, preferences and intended use. Shirts from ₹1,200.",
    title: "Made-to-Measure Tailoring in Bangalore",
    description: "Explore made-to-measure tailoring in Bangalore with doorstep measurements, fabric assessment and a fit refined for your work, travel and daily wardrobe. Shirts from ₹1,200.",
    eyebrow: "Precision for daily wear",
    lead: "Made-to-measure adapts a proven base pattern using your measurements and fit preferences. It is an efficient route to consistent shirts, trousers and tailored staples without relying on retail sizing.",
    includes: [
      "At-home or office appointment",
      "Collar, cuff and silhouette choices",
      "Measured shirt and trouser proportions",
      "Your fabric assessed, or sourcing options discussed",
      "Trial and alteration support",
      "Repeat-order measurement record",
    ],
    sections: [
      ["Beyond a size label", "Neck, shoulder, sleeve, chest, waist and garment length are considered together. The result is designed to avoid the compromises common in standard small, medium or large sizing."],
      ["Details with a purpose", "A collar should sit correctly under a jacket; a cuff should meet the wrist at the intended point. We guide these choices around your wardrobe rather than adding decoration for its own sake."],
      ["Built for repetition", "Once fit has been refined, the same measurement logic can support future shirts and wardrobe additions. Changes in posture or body shape can be recorded at the next appointment."],
      ["Doorstep convenience", "Consultation, fabric assessment and measuring can happen at your home or office across Bengaluru. This keeps the process private and reduces time away from your day."],
    ],
    faqs: [
      ["What is the difference between bespoke and made-to-measure?", "Bespoke develops an individual pattern and uses fittings to shape the garment from that pattern. Made-to-measure adjusts a proven base pattern to your measurements and selected details."],
      ["How much do made-to-measure shirts cost?", "Shirts start from ₹1,200. Your final quotation follows consultation and depends on the cloth you bring or choose and the detailing you select."],
      ["How long does a shirt take?", "A shirt is planned at around 10 days, agreed at consultation and confirmed before work begins."],
      ["Can you keep my measurements for later orders?", "Yes. Measurements and fit preferences can guide repeat work, with a fresh check recommended because bodies, posture and preferences change."],
      ["Do you visit offices in Bangalore?", "Yes. Aurum Bespoke offers appointment-only consultations at homes and offices across Greater Bengaluru."],
    ],
  },
  {
    slug: "wedding-suits-bangalore",
    name: "Wedding Suiting",
    image: "/images/wedding-suit.jpg",
    imageAlt: "White embroidered sherwani with covered buttons and a maroon pocket square — reference for wedding and ceremonial tailoring",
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
      ["Protect the timeline", "Wedding group orders are planned at around 30 days, and embroidered garments can take longer still. Early consultation leaves room for selection, trial, refinement and coordinated group work without rushed decisions."],
    ],
    faqs: [
      ["When should I order a wedding suit in Bangalore?", "As early as practical, especially for group orders or embroidered garments. Wedding group orders are planned at around 30 days; we confirm a realistic fitting and delivery schedule against your event dates at consultation."],
      ["Can you tailor for the groom’s family?", "Yes. Aurum Bespoke coordinates commissions for grooms, family members and wedding parties, and can collaborate with planners and stylists."],
      ["Do you make tuxedos and sherwanis?", "Yes. Wedding commissions can include bespoke suits, tuxedos, sherwanis, shirts and kurtas, depending on the ceremonies. Tuxedos and classic sherwanis start from ₹13,500."],
    ],
  },
  {
    slug: "corporate-wardrobe-bangalore",
    name: "Corporate Wardrobe",
    image: "/images/corporate-wardrobe.jpg",
    imageAlt: "Coordinated suits on dress forms in an atelier — reference for a corporate wardrobe programme",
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
      ["Can appointments happen at our office?", "Yes. Team and executive consultations can be arranged at an office across Greater Bengaluru by appointment."],
      ["Is there a minimum order?", "Order scope depends on the garment and programme. Contact the atelier with your team size, roles and timeline for a specific proposal."],
      ["How is a corporate programme priced?", "Each programme is quoted individually after we understand the garments, cloth and quantities involved. Business suits start from ₹15,000 and shirts from ₹1,200."],
    ],
  },
  {
    slug: "womens-bespoke-formalwear-bangalore",
    name: "Women's Bespoke Formalwear",
    image: "/images/womens-bespoke-suit.jpg",
    imageAlt: "Tailored blazer on a dress form — reference for a bespoke women's formalwear commission",
    short: "Bespoke women's suits, tailored blazers, trousers and formal separates, measured and fitted with the same rigour as our menswear.",
    title: "Women's Bespoke Formal Wear in Bangalore",
    description: "Commission bespoke women's formalwear in Bangalore — tailored suits, blazers, trousers and formal separates, with private home or office consultations and fittings.",
    eyebrow: "The same discipline, cut for her",
    lead: "A tailored jacket that actually follows the shoulder, a trouser that breaks exactly where it should, a suit that holds its line through a full working day. Women's formal tailoring asks the same questions of posture, proportion and cloth that menswear does — and deserves the same answers.",
    includes: [
      "Private consultation at your home or office",
      "20+ point body and posture study",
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
      ["How much does women's bespoke formalwear cost?", "Pricing for women's commissions is confirmed at consultation once the cloth, construction and detailing are agreed. We do not publish a starting figure for this service."],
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
    description: "Book a private bespoke tailor in Koramangala for suits, wedding wear and made-to-measure shirts, with consultation and fittings at your home or office.",
    intro: "For Koramangala clients, the atelier brings consultation, fabric assessment and precise measuring to your residence or workplace, then returns for the fitting and final delivery.",
  },
  {
    slug: "indiranagar",
    name: "Indiranagar",
    title: "Bespoke Suits in Indiranagar, Bangalore",
    description: "Commission bespoke suits in Indiranagar with private doorstep consultations, fabric assessment, precise measurements and considered fitting support.",
    intro: "Aurum Bespoke serves Indiranagar through private doorstep appointments for business suits, wedding tailoring, tuxedos, shirts and coordinated wardrobes.",
  },
  {
    slug: "whitefield",
    name: "Whitefield",
    title: "Custom Suits in Whitefield, Bangalore",
    description: "Arrange custom suit tailoring in Whitefield at your home or office, from fabric assessment and 20+ measurements through trial fitting and delivery.",
    intro: "Whitefield clients can arrange the full commission around home and office schedules, without travelling to a retail showroom or waiting for a walk-in fitting.",
  },
];

export type JournalPage = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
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
    description: "Understand what shapes bespoke suit pricing in Bangalore — starting prices, cloth, full-canvas construction, fittings and detailing.",
    answer: "A bespoke suit from Aurum Bespoke starts at ₹15,000 for business suiting. The final figure depends on the cloth you bring or choose, whether you opt for full-canvas construction, the detailing involved and the fitting programme. We publish our starting prices so you can plan, and confirm the rest at consultation.",
    sections: [
      ["What changes the price", "The largest variables are cloth, internal construction and labour. A lightweight worsted and a rare luxury fibre do not carry the same material cost. Full-canvas work takes more structure and time than a standard build. Functional buttonholes, unusual design requests and the complexity of the commission also affect the brief."],
      ["Compare the full specification", "Ask whether a quote includes cloth, a trial fitting, alteration support, canvas construction and finishing. Comparing only headline prices can place fundamentally different garments next to each other. A useful quote explains exactly what is being made."],
      ["Choose around use, not status", "The right spend depends on frequency of wear, climate, occasion and how the suit complements your wardrobe. A dependable navy business suit may create more value than a fragile statement cloth. Consultation should narrow decisions rather than push the most expensive option."],
      ["How Aurum Bespoke quotes", "After discussing use and fit, the atelier assesses your fabric or shows suitable cloth options and explains the construction choices. You receive a clear quotation before committing. For a current quote, book a private consultation at your home or office in Bengaluru."],
    ],
    takeawayTitle: "Before comparing quotes",
    takeawayText: "Ask each tailor to state what the price includes: cloth, construction, fittings, finishing and any alteration support. Compare like-for-like specifications, not just the headline amount.",
  },
  {
    slug: "bespoke-vs-made-to-measure",
    title: "Bespoke vs Made-to-Measure: What’s the Difference?",
    metaTitle: "Bespoke vs Made-to-Measure: What Is the Difference?",
    description: "Learn the practical difference between bespoke and made-to-measure tailoring, from pattern development and fittings to choice, fit and ideal use in Bangalore.",
    answer: "Bespoke starts with an individual pattern developed around the wearer and refined through fittings. Made-to-measure modifies an established base pattern using personal measurements. Both can outperform ready-to-wear when specified and fitted carefully.",
    sections: [
      ["The starting pattern", "A bespoke cutter develops the garment around the individual. Made-to-measure begins with a house block in a nearby size and adjusts defined points. This difference affects how much control the maker has over posture and proportion."],
      ["Fittings and refinement", "Bespoke commonly uses a trial stage to inspect balance, collar, chest, sleeve pitch and trouser line before final finishing. Made-to-measure often uses fewer intermediate stages. The right route depends on the garment and degree of correction needed."],
      ["Choice is not the only distinction", "Buttons and linings are visible choices, but pattern and construction matter more. A long menu of custom options does not by itself make a garment bespoke. Ask how the pattern is created and how fit is tested."],
      ["Which should you choose", "Choose bespoke when individual pattern control, tailoring structure and deep refinement matter most. Made-to-measure can be practical for repeat shirts and wardrobe staples. Aurum Bespoke explains the suitable route during consultation."],
    ],
    takeawayTitle: "Questions to ask before choosing",
    takeawayText: "Ask whether your pattern is drafted individually or adapted from a house block, how many fittings are planned, what construction is included, and what alteration support follows delivery.",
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
      ["Build a realistic timeline", "Wedding group orders are planned at around 30 days, and embroidery needs additional time on top. Begin early enough for cloth selection, measuring, trial and final adjustments. Aurum Bespoke confirms the schedule against actual event dates before work begins."],
    ],
    takeawayTitle: "Set the schedule from the event date",
    takeawayText: "Share every ceremony date, outfit and wearer at the first discussion. Agree on cloth selection and fitting dates early, and allow extra time for group orders and embroidered garments.",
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
    "Customer reviews are published on our Google Business Profile. We only display review text here once it has been pulled directly from that profile — we never write or paraphrase reviews ourselves.",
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
 * Approved starting price per service page.
 *
 * Keyed by service slug and derived only from the approved baseline above.
 * A slug absent from this map has no approved figure and must be presented as
 * "quoted at consultation" — never given an invented number.
 */
export const SERVICE_STARTING_PRICE: Record<string, number> = {
  "bespoke-suits-bangalore": 15000,
  "made-to-measure-bangalore": 1200,
  "wedding-suits-bangalore": 13500,
  "corporate-wardrobe-bangalore": 15000,
};
