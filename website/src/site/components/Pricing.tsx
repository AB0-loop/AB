import { AskAbout } from "./AskAbout";
import {
  PRICES,
  PRICE_DISCLAIMER,
  PRICE_GROUPS,
  PRICE_HEADING,
  PRICE_SECONDARY_NOTE,
  TIMELINES,
  TIMELINE_DISCLAIMER,
  formatINR,
} from "../lib/site";
import { Container, Reveal } from "./ui";

/**
 * Fixed Stitching Prices — the tariff ledger.
 *
 * The ten owner-approved stitching charges are set as a ruled ivory ledger:
 * one line per garment, leader dots, and the figure set large in the display
 * face. Half canvas and full canvas, handmade trouser and trouser, and bundi
 * and waistcoat are always separate lines. Nothing here is phrased as "from"
 * or "onwards", and fabric is never included.
 */
export function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 border-t border-line bg-paper text-paper-ink"
    >
      <Container className="py-16 sm:py-20 md:py-24">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end md:gap-14">
          <div>
            <Reveal>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-goldink">
                Pricing &amp; Timelines
              </p>
            </Reveal>
            <Reveal>
              <h2 className="mt-5 font-display text-[2.4rem] leading-[1.02] text-paper-ink sm:text-5xl md:text-6xl">
                {PRICE_HEADING}
              </h2>
            </Reveal>
          </div>
          <Reveal>
            <div className="md:pb-2">
              <p className="border-l border-goldink/50 pl-5 text-[15px] leading-relaxed text-paper-ink sm:text-base">
                <strong className="font-medium text-goldink">{PRICE_DISCLAIMER}</strong>{" "}
                Every garment below carries its own fixed charge — construction
                options are listed apart, never averaged together.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 border-t border-paper-line sm:mt-16">
          {PRICE_GROUPS.map((group) => (
            <div key={group.key} className="pt-7 sm:pt-9">
              <Reveal>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-paper-line pb-3">
                  <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-goldink">
                    {group.title}
                  </h3>
                  <p className="text-[12.5px] leading-snug text-paper-mute">
                    {group.blurb}
                  </p>
                </div>
              </Reveal>

              <dl>
                {PRICES.filter((line) => line.group === group.key).map((line) => (
                  <Reveal key={line.key}>
                    <div className="border-b border-paper-line py-4 sm:py-5">
                      <div className="flex items-baseline gap-3 sm:gap-5">
                        <dt className="text-[15px] leading-snug text-paper-ink sm:text-[17px]">
                          {line.label}
                        </dt>
                        <span
                          aria-hidden
                          className="mt-[-0.4em] hidden flex-1 self-start border-b border-dotted border-paper-line sm:block"
                        />
                        <dd className="ml-auto font-display text-[1.9rem] leading-none tabular-nums text-paper-ink sm:ml-0 sm:text-[2.4rem] md:text-[2.9rem]">
                          {formatINR(line.amount)}
                        </dd>
                      </div>
                      {/*
                        The scope line — the correction this ledger was missing.
                        It published "Half Canvas Suit Jacket ₹12,500" beside
                        "Trouser ₹2,000" with nothing to say that the first
                        figure already covered a jacket AND a trouser, so a
                        customer added the two and arrived at ₹14,500 for a
                        ₹12,500 suit. No figure is now shown without stating how
                        many garments it buys. Rendered as a second <dd> so the
                        dl stays valid and the price remains the accessible value.
                      */}
                      <dd className="mt-1.5 text-[12.5px] leading-snug text-paper-mute">
                        <span className="font-medium text-goldink">
                          {line.pieces === 1 ? "Single garment" : `${line.pieces} garments`} —
                          includes {line.includes.join(" + ")}
                        </span>
                        {line.note ? <span> · {line.note}</span> : null}
                      </dd>
                    </div>
                  </Reveal>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-paper-mute">
            {PRICE_DISCLAIMER} {PRICE_SECONDARY_NOTE}
          </p>
        </Reveal>

        <Reveal>
          <AskAbout className="mt-12" />
        </Reveal>
      </Container>

      <div className="border-t border-line bg-ink py-14 sm:py-16">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-2xl">
              <p className="text-[12px] uppercase tracking-[0.25em] text-gold">
                Indicative timelines
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-body">
                {TIMELINE_DISCLAIMER}
              </p>
            </div>
          </Reveal>
          <dl className="mt-9 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {TIMELINES.map((line) => (
              <Reveal key={line.label}>
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                  <dt className="text-[14px] text-body sm:text-[15px]">
                    {line.label}
                  </dt>
                  <dd className="text-right font-display text-xl text-gold sm:text-2xl">
                    {line.days === null ? (
                      <span className="font-sans text-[13px] uppercase leading-snug tracking-[0.14em] text-mute">
                        {line.note ?? "Confirmed at consultation"}
                      </span>
                    ) : (
                      <span className="tabular-nums">{line.days} calendar days</span>
                    )}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
          <Reveal>
            <p className="mt-6 max-w-3xl text-[13px] leading-relaxed text-mute">
              Overcoat schedules are agreed at consultation.
            </p>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
