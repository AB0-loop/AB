import { whatsappLink, SERVICE_AREAS, SOCIALS } from "../lib/site";
import { Container, Reveal, SectionHeading, Button } from "./ui";
import { Brand, MapPin, Sparkles } from "./icons";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-line bg-ink-2 py-14 sm:py-16 md:py-20">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Service area & partnerships"
          title="Tailoring, arranged around you."
          intro="The established target is an approximately 5 km service radius around Bengaluru. Appointment availability outside that area is confirmed separately."
        />

        <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-2">
          {/* Service areas / coverage */}
          <Reveal>
            <div className="h-full border border-line bg-ink p-6 sm:p-8">
              <p className="flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-gold">
                <MapPin className="h-4 w-4" /> Where we serve
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-mute">
                Private appointments are targeted around a 5 km radius of the Bengaluru
                atelier. Visits farther away are possible only by special arrangement and
                must be confirmed before an appointment is agreed.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {SERVICE_AREAS.map((area) => (
                  <span
                    key={area}
                    className="border border-line px-3 py-1.5 text-[12px] tracking-wide text-body"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Event planner / stylist collaboration */}
          <Reveal>
            <div className="flex h-full flex-col justify-between border border-gold/25 bg-gradient-to-br from-ink-3 to-ink p-6 sm:p-8">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center border border-gold/30 text-gold">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl text-bone sm:text-3xl">For planners &amp; stylists</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mute">
                  We collaborate with event planners, wedding stylists and hospitality teams to
                  deliver coordinated tailoring — groom’s party, corporate wardrobes and house
                  styles — built to a single standard.
                </p>
              </div>
              <div className="mt-7">
                <Button href={whatsappLink("Hello Aurum Bespoke, I'm an event planner/stylist and would love to collaborate.")}>
                  Partner with us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Socials */}
        <Reveal>
          <div className="mt-12 flex flex-col items-center gap-5 border-t border-line pt-10">
            <p className="text-[12px] uppercase tracking-[0.3em] text-mute">Follow the atelier</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {SOCIALS.map((s) => {
                const Icon = Brand[s.key];
                return (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center border border-gold/25 text-gold hover:border-gold hover:bg-gold hover:text-ink"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
