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
import { Container, Eyebrow, Reveal } from "./ui";
import { AskAbout } from "./AskAbout";

/**
 * Fixed Stitching Prices & Timelines.
 *
 * The ten owner-approved stitching charges, grouped by garment. Half canvas
 * and full canvas, handmade trouser and trouser, and bundi and waistcoat are
 * always shown as separate lines. Fabric is never included, and nothing here
 * is phrased as "from" or "onwards".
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
              {PRICE_HEADING}
            </h2>
          </Reveal>
          <Reveal>
            <p className="mt-6 text-[15px] leading-relaxed text-body sm:text-base">
              <strong className="font-medium text-gold">{PRICE_DISCLAIMER}</strong>
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {PRICE_GROUPS.map((group) => (
            <Reveal key={group.key}>
              <div className="h-full border border-line bg-ink-2 p-6 sm:p-8">
                <h3 className="font-display text-2xl text-bone sm:text-[1.7rem]">{group.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-mute">{group.blurb}</p>
                <dl className="mt-6">
                  {PRICES.filter((p) => p.group === group.key).map((line) => (
                    <div
                      key={line.key}
                      className="flex items-baseline justify-between gap-4 border-t border-line py-4"
                    >
                      <dt className="text-[15px] text-body">{line.label}</dt>
                      <dd className="font-display text-2xl text-gold sm:text-[1.7rem]">
                        {formatINR(line.amount)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-6 max-w-2xl text-center text-[13px] leading-relaxed text-mute">
            {PRICE_DISCLAIMER} {PRICE_SECONDARY_NOTE}
          </p>
        </Reveal>

        <Reveal>
          <AskAbout className="mt-10" />
        </Reveal>

        <Reveal>
          <div className="mt-14 border border-line bg-ink-2 p-6 sm:p-10">
            <h3 className="font-display text-2xl text-bone sm:text-3xl">Indicative timelines</h3>
            <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {TIMELINES.map((line) => (
                <div
                  key={line.label}
                  className="flex items-baseline justify-between gap-4 border-b border-line pb-4"
                >
                  <dt className="text-[14px] text-body sm:text-[15px]">{line.label}</dt>
                  <dd className="font-display text-xl text-gold sm:text-2xl">{line.days} days</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[13px] leading-relaxed text-mute">
              Overcoat schedules are agreed at consultation. {TIMELINE_DISCLAIMER}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
