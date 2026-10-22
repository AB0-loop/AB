import { FEATURES } from "../lib/site";
import { FEATURE_ICONS } from "./icons";
import { Container, Reveal, SectionHeading } from "./ui";

export function WhyBespoke() {
  return (
    <section id="why" className="scroll-mt-24 border-t border-line bg-ink-2 py-14 sm:py-16 md:py-20">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="The Aurum standard"
          title="Considered from first fitting to final delivery."
          intro="A private process shaped around your measurements, cloth, occasion and schedule."
        />

        <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.icon];
            return (
              <Reveal key={feature.title}>
                <article className="group h-full bg-ink-2 p-6 transition-colors hover:bg-ink-3 sm:p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-gold/30 text-gold transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                    {Icon ? <Icon className="h-5 w-5" /> : null}
                  </span>
                  <h3 className="mt-5 font-display text-xl text-bone">{feature.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-mute">{feature.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
