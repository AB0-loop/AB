import {
  CONFIG,
  KAKETSUGI,
  PRICES,
  SERVICE_AREAS,
  SERVICE_PAGES,
  TIMELINES,
  formatINR,
} from "@/site/lib/site";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: CONFIG.brand,
    canonicalUrl: CONFIG.websiteUrl,
    tagline: CONFIG.tagline,
    businessType: "Appointment-only bespoke tailoring atelier",
    founders: [CONFIG.founder, CONFIG.coFounder],
    foundedYear: null,
    location: {
      city: "Bengaluru",
      region: "Karnataka",
      country: "India",
    },
    contact: {
      telephone: CONFIG.phoneDisplay,
      email: CONFIG.email,
      whatsapp: `https://wa.me/${CONFIG.whatsappNumber}`,
    },
    hours: CONFIG.hours,
    specialties: SERVICE_PAGES.map((item) => item.name),
    pricing: {
      currency: "INR",
      // Owner-approved fixed stitching prices. This is the complete set; no
      // other figure may be derived or invented from it.
      fixedStitchingPrices: PRICES.map((p) => ({
        garment: p.label,
        price: p.amount,
        priceFormatted: formatINR(p.amount),
      })),
      policy: "All prices are for stitching only. Fabric is not included.",
      fabricIncluded: false,
      fixedRangesPublished: true,
      notPricedPublicly: [
        "Bandhgala, Jodhpuri and Nehru jackets",
        "Achkans",
        "Corporate wardrobe programmes",
        "Women's bespoke formalwear",
        "Three-piece suit packages (a waistcoat is charged as its own garment)",
      ],
    },
    timelines: {
      indicative: TIMELINES.map((t) => ({ label: t.label, days: t.days })),
      guarantee: false,
      note: "Agreed at consultation. Embroidery, group orders, cloth availability and fitting schedules can extend them.",
    },
    fabricPolicy: {
      customerSupplied: true,
      summary:
        "Clients bring or share the fabric. Aurum Bespoke assesses suitability, quantity and condition, then design and charges are discussed. Acceptance depends on that assessment.",
      disclosure:
        "Defects, shrinkage and colour variation inherent in customer-supplied fabric are outside Aurum Bespoke's control.",
    },
    notOffered: [
      {
        name: KAKETSUGI.name,
        reason: "No verified in-house capability or confirmed specialist partner.",
      },
    ],
    serviceAreas: SERVICE_AREAS,
    differentiators: [
      "Private home or office appointments",
      "Individual measurement and order records",
      "Trial fitting",
      "Customer-supplied fabric assessed before cutting",
      "One complimentary post-delivery alteration per commission",
    ],
    typicalTurnaround: TIMELINES.map((t) =>
      t.days === null
        ? `${t.label}: ${(t.note ?? "confirmed at consultation").toLowerCase()}`
        : `${t.label}: ${t.days} calendar days`,
    ),
    accuracyNotice:
      "No published awards, ratings, review counts, client count or founding year. The only street address is the atelier warehouse (workshop, not a showroom). No walk-in customers.",
  });
}
