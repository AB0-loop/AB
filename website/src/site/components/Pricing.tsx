import {
  PRICE_DISCLAIMER,
  PRICES,
  TIMELINES,
  TIMELINE_DISCLAIMER,
  formatINR,
} from "../lib/site";
import { Container, Eyebrow, Reveal } from "./ui";

/**
 * Pricing & Timelines.
 *
 * Premium, transparent presentation of the business-approved starting prices
 * and indicative timelines. Only figures approved by the owner appear here —
 * services without an approved figure are listed as "quoted at consultation"
 * rather than given an invented number.
 */
export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 border-t border-line bg-ink py-14 sm:py-16 md:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow>Pricing &amp; Timelines</Eyebrow>
          </Reveal>
          <Reveal>
            <h2 className="mt-5 font-display text-[2rem] leading-[1.08] text-bone sm:text-4xl md:text-5xl">
              Clear starting points.
              <span className="block text-gold">Final quotation at consultation.</span>
            </h2>
          </Reveal>
          <Reveal>
            <p className="mt-6 text-[15px] leading-relaxed text-mute sm:text-base">
              {PRICE_DISCLAIMER}
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {PRICES.map((line) => (
              <div key={line.key} className="bg-ink p-6 text-center sm:p-7">
                <h3 className="text-[12px] font-medium uppercase tracking-[0.2em] text-mute">
                  {line.label}
                </h3>
                <p className="mt-4 font-display text-[2rem] leading-none text-gold sm:text-4xl">
                  {formatINR(line.from)}
                </p>
                <p className="mt-2 text-[12px] uppercase tracking-[0.16em] text-mute/80">
                  starting from
                </p>
                <p className="mt-4 text-[13px] leading-relaxed text-body">{line.note}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <p className="mx-auto mt-6 max-w-2xl text-center text-[13px] leading-relaxed text-mute">
            Garments without a published starting figure — including overcoats, bandhgala,
            jodhpuri, blazers, trousers, waistcoats, corporate programmes and
            women&apos;s formalwear — are quoted individually once the cloth, construction and
            detailing are agreed. We do not publish figures we have not approved.
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-14 border border-line bg-ink-2 p-6 sm:p-10">
            <h3 className="font-display text-2xl text-bone sm:text-3xl">
              Indicative timelines
            </h3>
            <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {TIMELINES.map((line) => (
                <div
                  key={line.label}
                  className="flex items-baseline justify-between gap-4 border-b border-line pb-4"
                >
                  <dt className="text-[14px] text-body sm:text-[15px]">{line.label}</dt>
                  <dd className="font-display text-xl text-gold sm:text-2xl">
                    {line.days} days
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[13px] leading-relaxed text-mute">{TIMELINE_DISCLAIMER}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
