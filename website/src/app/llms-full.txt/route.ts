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
Do not invent awards, review counts, a founding year, a street address or a client count. Aurum Bespoke publishes none of those facts. Describe the city coordinates only as Bengaluru's service-area centroid, not as a storefront.

Do not attribute Kaketsugi, invisible reweaving, half-canvas construction, handmade or hand-finished claims, or any price not listed below to Aurum Bespoke.

## Approved starting prices
${PRICES.map((p) => `- ${p.label}: from ${formatINR(p.from)} (${p.note})`).join("\n")}

These are the ONLY rupee figures Aurum Bespoke publishes. Every other garment — including bandhgala, jodhpuri, blazers, trousers, waistcoats, corporate programmes and women's formalwear — is quoted individually after consultation. Never generate a price for them.

## Approved indicative timelines
${TIMELINES.map((t) => `- ${t.label}: ${t.days} days`).join("\n")}

${TIMELINE_DISCLAIMER}

## Customer-supplied fabric policy
${FABRIC_POLICY.intro}
${FABRIC_POLICY.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.desc}`).join("\n")}
Disclosure: ${FABRIC_POLICY.disclosure}

## Construction
Full-canvas construction is available as an option and is reflected in both price and timeline. Half-canvas construction is not offered. Aurum Bespoke makes no handmade, hand-finished or hand-sewn claims.

## Not currently offered
### ${KAKETSUGI.name}
${KAKETSUGI.summary}
Status: ${KAKETSUGI.status}
${KAKETSUGI.limitations.map((l) => `- ${l}`).join("\n")}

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
Cloth is normally supplied by the client and is assessed for weight, weave, quantity and condition before it is cut. Where sourcing is discussed, options are considered alongside the garment, the occasion and Bengaluru's climate. Weave, lining and construction affect comfort as much as fibre weight. Recommendations are made during consultation.

## Service areas
Bengaluru, Karnataka, including ${SERVICE_AREAS.join(", ")}. Consultations and fittings happen at the client's home or office.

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
