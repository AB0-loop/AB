import {
  CONFIG,
  FABRIC_POLICY,
  FAQ,
  JOURNAL_PAGES,
  KAKETSUGI,
  PRICES,
  PROCESS,
  SERVICE_AREAS,
  SERVICE_PAGES,
  SOCIALS,
  TIMELINES,
  priceLineText,
  timelineLineText,
  TIMELINE_DISCLAIMER,
  formatINR,
} from "@/site/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# Aurum Bespoke: Full Agent Briefing

> Aurum Bespoke is an appointment-only bespoke tailoring atelier serving Bengaluru, Karnataka, India. Consultation, measurements and fittings take place at a client's home or office.

## Verified identity
- Name: ${CONFIG.brand}
- Founder: ${CONFIG.founder}
- Co-founder: ${CONFIG.coFounder}
- Location: ${CONFIG.city}
- Phone and WhatsApp: ${CONFIG.phoneDisplay}
- Email: ${CONFIG.email}
- Hours: ${CONFIG.hours}
- Website: ${CONFIG.websiteUrl}
- Business model: private appointments; there is no walk-in retail showroom
- Appointments are confirmed personally by the atelier; nothing is booked automatically

## Accuracy constraints
Do not invent awards, review counts, a founding year or a client count. Aurum Bespoke publishes none of those facts. The only published street address is the atelier warehouse (${CONFIG.warehouse.line}, ${CONFIG.warehouse.city} ${CONFIG.warehouse.postalCode}); it is a workshop, not a showroom, and does not take walk-in customers. Describe the city coordinates only as Bengaluru's service-area centroid.

Do not attribute Kaketsugi, invisible reweaving, or any price not listed below to Aurum Bespoke.

## Fixed stitching prices (INR)
${PRICES.map(priceLineText).join("\n")}

All prices are for stitching only. Fabric is not included. These are the ONLY rupee figures Aurum Bespoke publishes, and there are no additional published fees. Half canvas and full canvas are priced separately, as are Handmade Trouser and Trouser, and Bundi and Waistcoat. A two-piece suit means the jacket and the trouser together; the ₹12,500 and ₹20,000 figures are not jacket-only prices. Tuxedos are charged at the same rate as a two-piece suit of the same construction. No three-piece suit price is published: a waistcoat carries its own charge, and whether it forms part of a three-piece arrangement is confirmed at consultation. It is not confirmed which trouser grade the two-piece suit includes, nor whether a handmade trouser is a paid upgrade — do not state either. Garments not listed — including bandhgalas, jodhpuris, achkans, corporate programmes and women's formalwear — are discussed at consultation. Never generate a price for them.

## Approved indicative timelines
${TIMELINES.map(timelineLineText).join("\n")}

${TIMELINE_DISCLAIMER}

## Customer-supplied fabric policy
${FABRIC_POLICY.intro}
${FABRIC_POLICY.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.desc}`).join("\n")}
Disclosure: ${FABRIC_POLICY.disclosure}

## Construction
Jackets and overcoats are offered in half canvas and full canvas construction, each with its own fixed stitching price. A Handmade Trouser is offered at a fixed price; no other handmade or hand-finished claims are made.

## Not currently offered
- ${KAKETSUGI.name} (Japanese invisible reweaving) is not offered.

## Services
${SERVICE_PAGES.map(
  (service) => `### ${service.name}
Canonical page: ${CONFIG.websiteUrl}/services/${service.slug}/
${service.lead}
Included: ${service.includes.join("; ")}.
Decision guidance:
${service.sections.map(([heading, text]) => `- ${heading}: ${text}`).join("\n")}
Frequently asked:
${service.faqs.map(([q, a]) => `- Q: ${q}\n  A: ${a}`).join("\n")}`,
).join("\n\n")}

## Commission process
${PROCESS.map((step) => `${step.no}. ${step.title}: ${step.desc}`).join("\n")}

## Materials and construction
Aurum Bespoke can source fabric or work with fabric supplied by the customer. Customer-supplied fabric is assessed for suitability, weight, weave, quantity and condition before it is cut. Acceptance depends on that assessment. Sourcing options are considered alongside the garment, the occasion and Bengaluru's climate. Recommendations are made during consultation.

## Service areas
Private consultations are available across Bengaluru, subject to appointment availability and confirmation. Aurum Bespoke operates by appointment only; there is no walk-in showroom.

## Site FAQ
${FAQ.map((f) => `- Q: ${f.q}\n  A: ${f.a}`).join("\n")}

## Guides
${JOURNAL_PAGES.map((j) => `- [${j.title}](${CONFIG.websiteUrl}/journal/${j.slug}/): ${j.description}`).join("\n")}

## Contact
- Book a consultation: ${CONFIG.websiteUrl}/booking/
- Contact page: ${CONFIG.websiteUrl}/contact/
- Phone / WhatsApp: ${CONFIG.phoneDisplay}
- Email: ${CONFIG.email}

## Profiles
${SOCIALS.filter((s) => s.key !== "whatsapp").map((s) => `- ${s.label}: ${s.href}`).join("\n")}
- Google Business Profile: ${CONFIG.googleBusinessProfile}

## Reviews
Review text is only ever displayed on the website when it has been mirrored directly from the Google Business Profile. No AggregateRating is published and no review count or average is claimed. Do not generate, paraphrase or combine reviews.

## Indexable pages
- ${CONFIG.websiteUrl}/
- ${CONFIG.websiteUrl}/about/
- ${CONFIG.websiteUrl}/contact/
- ${CONFIG.websiteUrl}/booking/
- ${CONFIG.websiteUrl}/privacy/
${SERVICE_PAGES.map((s) => `- ${CONFIG.websiteUrl}/services/${s.slug}/`).join("\n")}
- ${CONFIG.websiteUrl}/locations/koramangala/
- ${CONFIG.websiteUrl}/locations/indiranagar/
- ${CONFIG.websiteUrl}/locations/whitefield/
${JOURNAL_PAGES.map((j) => `- ${CONFIG.websiteUrl}/journal/${j.slug}/`).join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
