import { SUITS } from "../lib/site";
import { Container, Eyebrow, Reveal, SectionHeading } from "./ui";
import { Check } from "./icons";

export function Suits() {
  return (
    <section id="suits" className="scroll-mt-24 border-t border-line bg-ink py-14 sm:py-16 md:py-20">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="The Flagship"
          title="How an Aurum suit is built"
          intro={SUITS.intro}
        />
        {/* Construction details */}
        <div className="mt-10 grid gap-x-12 gap-y-8 sm:mt-14 md:grid-cols-2">
          <Reveal>
            <div>
              <Eyebrow>What defines an Aurum Bespoke suit</Eyebrow>
              <h3 className="mt-5 font-display text-3xl text-bone sm:text-4xl">
                The parts you never see decide the fit.
              </h3>
            </div>
          </Reveal>
          <div className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {SUITS.details.map((d, i) => (
              <Reveal key={d.title}>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center bg-gold/15 text-gold">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h4 className="font-display text-lg text-bone">{d.title}</h4>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-mute">{d.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <p className="mx-auto mt-12 max-w-xl sm:mt-16 text-center font-display text-2xl italic leading-snug text-bone/90">
            A suit is the quietest way to be remembered. We’d be glad to make yours.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
