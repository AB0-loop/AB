import { CONFIG, COLLECTIONS, FAQ, SOCIALS, SERVICE_AREAS } from "./site";
import { COLLECTION_PRICING } from "./commercial";

const ORG_ID = `${CONFIG.websiteUrl}/#organisation`;
const SITE_ID = `${CONFIG.websiteUrl}/#website`;

/*
 * Structured data must match the visible page. No street address, opening hours,
 * geo coordinates, payment methods, languages or ratings are declared unless
 * they are verified; the business is an appointment-led service in Bengaluru.
 */
function graph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": ORG_ID,
        name: CONFIG.brand,
        alternateName: "Aurum Bespoke Tailoring",
        slogan: CONFIG.tagline,
        description:
          "Appointment-only bespoke tailoring atelier in Bengaluru: bespoke suits, tuxedos, sherwanis, shirts, kurta pajama, corporate wardrobes and women's formal wear, with private home and office consultations.",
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
        priceRange: "₹₹₹",
        currenciesAccepted: "INR",
        founder: [{ "@id": `${CONFIG.websiteUrl}/#founder` }, { "@id": `${CONFIG.websiteUrl}/#cofounder` }],
        employee: [{ "@id": `${CONFIG.websiteUrl}/#founder` }, { "@id": `${CONFIG.websiteUrl}/#cofounder` }],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Bengaluru" },
          { "@type": "State", name: "Karnataka" },
          ...SERVICE_AREAS.map((a) => ({ "@type": "Place", name: a })),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Bespoke Collections",
          itemListElement: COLLECTIONS.map((c) => {
            const pricing = COLLECTION_PRICING[c.id];
            return {
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: c.name, description: c.blurb },
              ...(pricing
                ? {
                    priceSpecification: {
                      "@type": "PriceSpecification",
                      minPrice: pricing.from,
                      priceCurrency: "INR",
                    },
                  }
                : {}),
            };
          }),
        },
        sameAs: [CONFIG.googleBusinessProfile, ...SOCIALS.filter((s) => s.key !== "whatsapp").map((s) => s.href)],
        hasMap: CONFIG.googleBusinessProfile,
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
        primaryImageOfPage: `${CONFIG.websiteUrl}/brand/aurum-mark-v2.png`,
      },
      {
        "@type": "FAQPage",
        "@id": `${CONFIG.websiteUrl}/#faq`,
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "Service",
        "@id": `${CONFIG.websiteUrl}/#service`,
        serviceType: "Bespoke tailoring with home and office consultation",
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "City", name: "Bengaluru" },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: `${CONFIG.websiteUrl}/booking/`,
          servicePhone: CONFIG.phoneDisplay,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${CONFIG.websiteUrl}/#breadcrumb`,
        itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: CONFIG.websiteUrl }],
      },
    ],
  };
}

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      // Structured data for SEO / AEO / GEO discovery.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph()).replace(/</g, "\\u003c") }}
    />
  );
}
