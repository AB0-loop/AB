import { CONFIG, PRICES, PRICE_RANGE, SOCIALS } from "@/site/lib/site";

export const dynamic = "force-static";

/**
 * Machine-readable brand/entity reference.
 *
 * Accuracy constraints applied here:
 *  - No `ClothingStore` type: Aurum Bespoke is appointment-only and has no
 *    walk-in premises, so a retail-store type would misrepresent the business.
 *  - The only street address published is the atelier warehouse (a workshop,
 *    not a showroom), matching the site's LocalBusiness JSON-LD.
 *  - No aggregate rating or review count: no verified review feed exists.
 *  - Only the ten owner-approved fixed stitching prices are published.
 */
export function GET() {
  return Response.json({
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": `${CONFIG.websiteUrl}/#organisation`,
    name: CONFIG.brand,
    alternateName: "Aurum Bespoke Tailoring",
    url: CONFIG.websiteUrl,
    slogan: CONFIG.tagline,
    description:
      "Appointment-only bespoke tailoring atelier in Bengaluru. Suits, tuxedos, sherwanis, bandhgala, shirts, ethnic wear and women's bespoke formalwear, with private home and office consultations and fittings.",
    founder: [
      { "@type": "Person", name: CONFIG.founder },
      { "@type": "Person", name: CONFIG.coFounder },
    ],
    telephone: CONFIG.phoneDisplay,
    email: CONFIG.email,
    // Lowest to highest fixed stitching price published on the site.
    priceRange: PRICE_RANGE,
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      streetAddress: CONFIG.warehouse.line,
      addressLocality: "Bengaluru",
      postalCode: CONFIG.warehouse.postalCode,
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    areaServed: { "@type": "City", name: "Bengaluru" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Bespoke Commissions",
      itemListElement: PRICES.map((p) => ({
        "@type": "Offer",
        priceCurrency: "INR",
        price: p.amount,
        description: "Fixed stitching price. Fabric not included.",
        itemOffered: {
          "@type": "Service",
          name: p.label,
          description: "Fixed stitching price; fabric not included.",
        },
      })),
    },
    sameAs: [
      CONFIG.googleBusinessProfile,
      ...SOCIALS.filter((item) => item.key !== "whatsapp").map((item) => item.href),
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: CONFIG.phoneDisplay,
      email: CONFIG.email,
      availableLanguage: ["English", "Hindi", "Kannada"],
    },
  });
}
