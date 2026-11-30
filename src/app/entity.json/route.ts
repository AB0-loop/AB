import { CONFIG, SERVICE_AREAS, SOCIALS } from "@/site/lib/site";

export const dynamic = "force-static";

/** Machine-readable entity record. Mirrors the visible site: no street address, ratings, or unverified facts. */
export function GET() {
  return Response.json({
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "Organization"],
    "@id": `${CONFIG.websiteUrl}/#organisation`,
    name: CONFIG.brand,
    alternateName: "Aurum Bespoke Tailoring",
    slogan: CONFIG.tagline,
    url: CONFIG.websiteUrl,
    founder: [
      { "@type": "Person", name: CONFIG.founder, jobTitle: "Founder" },
      { "@type": "Person", name: CONFIG.coFounder, jobTitle: "Co-Founder" },
    ],
    telephone: CONFIG.phoneDisplay,
    email: CONFIG.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Bengaluru" },
      ...SERVICE_AREAS.map((name) => ({ "@type": "Place", name })),
    ],
    sameAs: [CONFIG.googleBusinessProfile, ...SOCIALS.filter((item) => item.key !== "whatsapp").map((item) => item.href)],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: CONFIG.phoneDisplay,
      email: CONFIG.email,
      availableLanguage: ["English"],
    },
  });
}
