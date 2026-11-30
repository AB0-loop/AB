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
      // Business-approved starting prices. This is the complete set; no other
      // figure may be derived or invented from it.
      startingPrices: PRICES.map((p) => ({
        category: p.label,
        from: p.from,
        fromFormatted: formatINR(p.from),
        covers: p.note,
      })),
      policy:
        "Starting prices shown. Final quotation follows consultation and depends on cloth, construction, detailing and complexity.",
      fixedRangesPublished: true,
      notPricedPublicly: [
        "Bandhgala, Jodhpuri and Nehru jackets",
        "Blazers, trousers and waistcoats",
        "Corporate wardrobe programmes",
        "Women's bespoke formalwear",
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
      "20+ point measurement study",
      "Trial fitting",
      "Customer-supplied fabric assessed before cutting",
      "Ongoing alteration support",
    ],
    typicalTurnaround: TIMELINES.map((t) => `${t.label}: ${t.days} days`),
    accuracyNotice:
      "No published street address, awards, ratings, review counts, client count or founding year. No walk-in showroom.",
  });
}
