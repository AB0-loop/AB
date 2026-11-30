import { CONFIG, FAQ, SERVICE_AREAS, SERVICE_PAGES } from "@/site/lib/site";
import {
  CUSTOMER_FABRIC_POLICY,
  PRICE_NOTE,
  STARTING_PRICE_LIST,
  TIMELINE_LIST,
  TIMELINE_NOTE,
  formatINR,
  getServiceFacts,
} from "@/site/lib/commercial";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${CONFIG.brand} — full reference

${CONFIG.brand} (${CONFIG.tagline}) is an appointment-only bespoke tailoring atelier in Bengaluru, Karnataka, India.

## Business model
- Private consultations, measurements and fittings at the client's home or office across Bengaluru.
- Appointment-led. The atelier confirms each appointment personally, usually over WhatsApp.
- There is no walk-in showroom and no retail storefront.
- Founders: ${CONFIG.founder} (Founder) and ${CONFIG.coFounder} (Co-Founder).
- Contact: ${CONFIG.email}; phone and WhatsApp ${CONFIG.phoneDisplay}.
- Appointment windows: ${CONFIG.hours}.
- Hundreds of happy clients dressed across Bengaluru.
- Masters with more than 15 years at the bench.

## Service areas
Bengaluru, including ${SERVICE_AREAS.join(", ")}.

## Services
${SERVICE_PAGES.map((item) => `### ${item.name}
- URL: ${CONFIG.websiteUrl}/services/${item.slug}/
- Summary: ${item.short}
- Investment: ${getServiceFacts(item.slug).price}
- Typical timeline: ${getServiceFacts(item.slug).timeline}`).join("\n\n")}

## Starting prices (INR)
${STARTING_PRICE_LIST.map((item) => `- ${item.garment}: from ${formatINR(item.amount)}`).join("\n")}
${PRICE_NOTE}

## Typical timelines
${TIMELINE_LIST.map((item) => `- ${item.garment}: ${item.days} days`).join("\n")}
${TIMELINE_NOTE}

## Customer-supplied cloth
${CUSTOMER_FABRIC_POLICY.map((line) => `- ${line}`).join("\n")}

## Frequently asked questions
${FAQ.map((item) => `Q: ${item.q}\nA: ${item.a}`).join("\n\n")}

## Things Aurum Bespoke does not claim
- No published awards, ratings or review totals.
- Two statements are published on the business's own authority: hundreds of happy clients dressed, and masters with more than fifteen years at the bench.
- No fixed price for every garment; prices are quoted after consultation except where a starting price is listed.
- No guaranteed delivery dates; timelines are typical estimates confirmed at consultation.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
