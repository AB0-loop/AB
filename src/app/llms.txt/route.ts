import { CONFIG, JOURNAL_PAGES, SERVICE_AREAS, SERVICE_PAGES } from "@/site/lib/site";
import {
  PRICE_NOTE,
  STARTING_PRICE_LIST,
  TIMELINE_LIST,
  TIMELINE_NOTE,
  formatINR,
  getServiceFacts,
} from "@/site/lib/commercial";

export const dynamic = "force-static";

export function GET() {
  const services = SERVICE_PAGES.map(
    (item) =>
      `- [${item.name}](${CONFIG.websiteUrl}/services/${item.slug}/): ${item.short} Investment: ${getServiceFacts(item.slug).price}.`,
  ).join("\n");
  const prices = STARTING_PRICE_LIST.map((item) => `- ${item.garment}: from ${formatINR(item.amount)}`).join("\n");
  const timelines = TIMELINE_LIST.map((item) => `- ${item.garment}: ${item.days} days`).join("\n");
  const guides = JOURNAL_PAGES.map(
    (item) => `- [${item.title}](${CONFIG.websiteUrl}/journal/${item.slug}/): ${item.description}`,
  ).join("\n");

  const body = `# ${CONFIG.brand}

> ${CONFIG.tagline}. Aurum Bespoke is an appointment-only bespoke tailoring atelier in Bengaluru, India. It makes bespoke suits, tuxedos, sherwanis, shirts, kurta pajama, corporate wardrobes and women's formal wear, with private consultations and fittings at the client's home or office.

Aurum Bespoke has no walk-in showroom. Every commission begins with a private appointment that the atelier confirms personally.

## The atelier
- Hundreds of happy clients dressed across Bengaluru.
- Masters of the craft with more than fifteen years at the bench.
- Private consultations, measurements and fittings at the client's home or office.

## Services
${services}

## Starting prices (INR)
${prices}
${PRICE_NOTE}

## Typical timelines
${timelines}
${TIMELINE_NOTE}

## Process
- Consultation at the client's home or office, fabric selection, 20+ point measurements, trial fitting, final delivery and alteration support.
- Customers may share or bring their own cloth. It is assessed for suitability, quantity and condition before work begins.

## Service areas
- Bengaluru, Karnataka, including ${SERVICE_AREAS.join(", ")}.

## Contact
- [Book a consultation](${CONFIG.websiteUrl}/booking/): request a private home or office appointment.
- [Contact Aurum Bespoke](${CONFIG.websiteUrl}/contact/): WhatsApp or phone ${CONFIG.phoneDisplay}; email ${CONFIG.email}.
- Founders: ${CONFIG.founder} and ${CONFIG.coFounder}.

## Guides
${guides}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
