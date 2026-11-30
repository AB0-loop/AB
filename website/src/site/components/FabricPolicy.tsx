import { FABRIC_POLICY } from "../lib/site";
import { Container, Eyebrow, Reveal } from "./ui";

/**
 * Customer-supplied fabric policy.
 *
 * States the approved policy in full — including the disclosure that defects,
 * shrinkage and colour variation inherent in customer-supplied cloth are
 * outside our control. This is a business requirement, not marketing copy.
 */
export function FabricPolicy() {
  return (
    <section id="fabric" className="scroll-mt-24 border-t border-line bg-ink-2 py-14 sm:py-16 md:py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Your Fabric</Eyebrow>
            </Reveal>
            <Reveal>
              <h2 className="mt-5 font-display text-[2rem] leading-[1.08] text-bone sm:text-4xl md:text-5xl">
                {FABRIC_POLICY.heading}
              </h2>
            </Reveal>
            <Reveal>
              <p className="mt-6 text-[15px] leading-relaxed text-mute sm:text-base">
                {FABRIC_POLICY.intro}
              </p>
            </Reveal>
            <Reveal>
              <div className="mt-8 border border-gold/25 bg-gold/5 p-5 sm:p-6">
                <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-gold">
                  Please note
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-body sm:text-[14px]">
                  {FABRIC_POLICY.disclosure}
                </p>
              </div>
            </Reveal>
          </div>

          <ol className="space-y-px border border-line bg-line">
            {FABRIC_POLICY.steps.map((step, i) => (
              <Reveal key={step.title}>
                <li className="flex gap-5 bg-ink p-6 sm:gap-7 sm:p-8">
                  <span className="font-display text-2xl text-gold/70 sm:text-3xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-bone sm:text-2xl">{step.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-mute sm:text-[15px]">
                      {step.desc}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
