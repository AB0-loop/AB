import {
  COLLECTIONS,
  CONFIG,
  FAQ,
  PRICES,
  SERVICE_AREAS,
  SOCIALS,
  TIMELINES,
} from "./site";

const ORG_ID = `${CONFIG.websiteUrl}/#organisation`;
const SITE_ID = `${CONFIG.websiteUrl}/#website`;

/**
 * Structured data.
 *
 * Accuracy rules:
 *  - No AggregateRating is emitted anywhere. Google only permits it for
 *    reviews that are genuinely on the page and that meet its eligibility
 *    rules; our review mirror is empty until the Business Profile API is
 *    authorised, so claiming a rating would be fabricated data.
 *  - Prices appear only where the business has approved a starting figure.
 *  - The atelier warehouse address is published (real premises); the business
 *    model remains private consultation, not walk-in retail.
 *  - No half-canvas or handmade claims appear.
 */
function graph() {
  const pricedCollections = COLLECTIONS.filter((c) => typeof c.priceFrom === "number");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService", "Organization"],
        "@id": ORG_ID,
        name: CONFIG.brand,
        alternateName: "Aurum Bespoke Tailoring",
        slogan: CONFIG.tagline,
        description:
          "Appointment-only bespoke tailoring atelier in Bengaluru offering suits, tuxedos, sherwanis, bandhgala, shirts, ethnic wear and women's bespoke formalwear, with private home and office consultations and fittings.",
        url: CONFIG.websiteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${CONFIG.websiteUrl}/brand/icon-512.png`,
          width: 512,
          height: 512,
        },
        image: `${CONFIG.websiteUrl}/brand/aurum-mark-v2.png`,
        telephone: CONFIG.phoneHref.replace("tel:", ""),
        email: CONFIG.email,
        // Lowest approved starting price, matching the figures visible on site.
        priceRange: "₹1,200+",
        currenciesAccepted: "INR",
        founder: [{ "@id": `${CONFIG.websiteUrl}/#founder` }, { "@id": `${CONFIG.websiteUrl}/#cofounder` }],
        employee: [{ "@id": `${CONFIG.websiteUrl}/#founder` }, { "@id": `${CONFIG.websiteUrl}/#cofounder` }],
        address: {
          "@type": "PostalAddress",
          streetAddress: CONFIG.warehouse.line,
          addressLocality: CONFIG.warehouse.city,
          addressRegion: "Karnataka",
          postalCode: CONFIG.warehouse.postalCode,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: CONFIG.geo.lat,
          longitude: CONFIG.geo.lng,
        },
        areaServed: [
          { "@type": "City", name: "Bengaluru" },
          { "@type": "State", name: "Karnataka" },
          ...SERVICE_AREAS.map((a) => ({ "@type": "Place", name: a })),
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "10:00",
            closes: "20:00",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Bespoke Commissions",
          itemListElement: pricedCollections.map((c) => ({
            "@type": "Offer",
            priceCurrency: "INR",
            // A starting price, expressed as the approved lower bound.
            price: c.priceFrom,
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "INR",
              minPrice: c.priceFrom,
              description: `Starting price for ${c.name.toLowerCase()}. Final quotation follows consultation.`,
            },
            itemOffered: {
              "@type": "Service",
              name: c.name,
              description: c.blurb,
              provider: { "@id": ORG_ID },
            },
          })),
        },
        hasOfferCatalogNote: undefined,
        sameAs: [
          CONFIG.googleBusinessProfile,
          ...SOCIALS.filter((s) => s.key !== "whatsapp").map((s) => s.href),
        ],
        hasMap: CONFIG.googleBusinessProfile,
        paymentAccepted: "Cash, UPI, Bank Transfer, Card",
        knowsLanguage: ["en-IN", "hi", "ur", "kn"],
        knowsAbout: [
          "Bespoke tailoring",
          "Made-to-measure tailoring",
          "Menswear",
          "Women's bespoke formalwear",
          "Suit construction",
          "Wedding tailoring",
          "Corporate wardrobe programmes",
        ],
      },
      {
        "@type": "Person",
        "@id": `${CONFIG.websiteUrl}/#founder`,
        name: CONFIG.founder,
        jobTitle: "Founder",
        worksFor: { "@id": ORG_ID },
        knowsAbout: ["Bespoke tailoring", "Menswear", "Suit construction"],
      },
      {
        "@type": "Person",
        "@id": `${CONFIG.websiteUrl}/#cofounder`,
        name: CONFIG.coFounder,
        jobTitle: "Co-Founder",
        worksFor: { "@id": ORG_ID },
        knowsAbout: ["Bespoke tailoring", "Menswear"],
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: CONFIG.websiteUrl,
        name: CONFIG.brand,
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "WebPage",
        "@id": `${CONFIG.websiteUrl}/#webpage`,
        url: CONFIG.websiteUrl,
        name: `${CONFIG.brand} — ${CONFIG.tagline}`,
        isPartOf: { "@id": SITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: `${CONFIG.websiteUrl}/images/hero-cloth-shears.jpg`,
      },
      {
        "@type": "FAQPage",
        "@id": `${CONFIG.websiteUrl}/#faq`,
        // Only questions that are visibly answered in the on-page FAQ accordion.
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "Service",
        "@id": `${CONFIG.websiteUrl}/#service`,
        serviceType: "Bespoke tailoring with home & office consultation",
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "City", name: "Bengaluru" },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: `${CONFIG.websiteUrl}/#booking`,
          servicePhone: CONFIG.phoneDisplay,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${CONFIG.websiteUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: CONFIG.websiteUrl },
        ],
      },
    ],
  };
}

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      // Structured data for SEO / AEO / GEO discovery.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph()) }}
    />
  );
}

/** Approved starting prices, exported for machine-readable endpoints. */
export const APPROVED_PRICES = PRICES;

/** Approved indicative timelines, exported for machine-readable endpoints. */
export const APPROVED_TIMELINES = TIMELINES;
