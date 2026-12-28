import {
  CONFIG,
  JOURNAL_PAGES,
  PRICES,
  SERVICE_AREAS,
  SERVICE_PAGES,
  TIMELINES,
  priceLineText,
  timelineLineText,
  formatINR,
} from "@/site/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${CONFIG.brand}

> ${CONFIG.tagline}. Appointment-only bespoke tailoring in Bengaluru, with consultations and fittings at a client's home or office.

## Services
${SERVICE_PAGES.map((item) => `- [${item.name}](${CONFIG.websiteUrl}/services/${item.slug}/): ${item.short}`).join("\n")}

## Process
- WhatsApp enquiry, appointment confirmation, fabric selection or assessment, measurements, payment, production, trial and final delivery.
- Every commission includes one complimentary post-delivery alteration to help refine the final fit. Additional alteration requirements are assessed individually.
- Aurum Bespoke can source fabric or work with fabric supplied by the customer. Customer-supplied fabric is assessed for suitability, quantity and condition, then design and charges are agreed. Acceptance depends on that assessment.
- Defects, shrinkage and colour variation inherent in customer-supplied fabric are outside Aurum Bespoke's control.

## Fixed stitching prices (INR)
${PRICES.map(priceLineText).join("\n")}
- All prices are for stitching only. Fabric is not included.
- A two-piece suit means the jacket and the trouser together. The ₹12,500 and ₹20,000 figures are not jacket-only prices.
- Tuxedos are charged at the same rate as a two-piece suit of the same construction.
- It is not confirmed which trouser grade the two-piece suit includes, nor whether a handmade trouser is a paid upgrade. Do not state either.
- No three-piece suit price is published. A waistcoat carries its own charge, and whether it forms part of a three-piece arrangement is confirmed at consultation.
- Garments not listed (for example bandhgalas, jodhpuris, achkans and women's formalwear) are discussed at consultation. No other figure is published.

## Approved indicative timelines
${TIMELINES.map(timelineLineText).join("\n")}
- Timelines are agreed at consultation and are not unconditional guarantees.

## Not currently offered
- Kaketsugi (Japanese invisible fabric reweaving): not offered. No verified in-house capability or specialist partner, so no price, timeline or result is claimed.

## Service areas
- Private consultations are available across Bengaluru, subject to appointment availability and confirmation. Aurum Bespoke operates by appointment only; there is no walk-in showroom.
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
