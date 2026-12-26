import {
  CONFIG,
  JOURNAL_PAGES,
  PRICES,
  SERVICE_AREAS,
  SERVICE_PAGES,
  TIMELINES,
  formatINR,
} from "@/site/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${CONFIG.brand}

> ${CONFIG.tagline}. Appointment-only bespoke tailoring in Bengaluru, with consultations and fittings at a client's home or office.

## Services
${SERVICE_PAGES.map((item) => `- [${item.name}](${CONFIG.websiteUrl}/services/${item.slug}/): ${item.short}`).join("\n")}

## Process
- WhatsApp enquiry, appointment confirmation, fabric assessment, measurements, payment, production, trial and completion arrangements.
- Personal monogram embroidery is included for each client's outfit.
- Post-delivery alteration support is available to help refine the final fit; scope and charges are confirmed for the commission.
- Customer records are maintained to support future enquiries and repeat orders. Individual measurements or patterns are not necessarily retained for every commission.
- Aurum Bespoke can source fabric or work with fabric supplied by the customer. Supplied fabric is assessed for suitability, quantity and condition, then design and charges are agreed. Acceptance depends on that assessment.
- Defects, shrinkage and colour variation inherent in customer-supplied fabric are outside Aurum Bespoke's control.

## Fixed stitching prices (INR)
${PRICES.map((p) => `- ${p.label}: ${formatINR(p.amount)}`).join("\n")}
- All prices are for stitching only. Fabric is not included.
- Garments not listed (for example tuxedos, bandhgalas, kurtas and women's formalwear) are discussed at consultation. No other figure is published.

## Approved indicative timelines
${TIMELINES.map((t) => `- ${t.label}: ${t.days} days`).join("\n")}
- Timelines are agreed at consultation and are not unconditional guarantees.

## Not currently offered
- Kaketsugi (Japanese invisible fabric reweaving): not offered. No verified in-house capability or specialist partner, so no price, timeline or result is claimed.

## Service areas
- The established target is approximately a 5 km service radius around Bengaluru. Appointment locations outside confirmed coverage require special-arrangement confirmation.
- There is no walk-in retail showroom; the service is private and appointment-only.

## Contact
- [Book a consultation](${CONFIG.websiteUrl}/booking/): request a home or office appointment. Aurum Bespoke confirms appointments personally.
- [Contact Aurum Bespoke](${CONFIG.websiteUrl}/contact/): WhatsApp/phone ${CONFIG.phoneDisplay}; email ${CONFIG.email}.

## Guides
${JOURNAL_PAGES.map((item) => `- [${item.title}](${CONFIG.websiteUrl}/journal/${item.slug}/): ${item.description}`).join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
