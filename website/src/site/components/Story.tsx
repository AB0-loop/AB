import Image from "next/image";
import { Container, Eyebrow, Reveal, Button } from "./ui";

/** Self-hosted reference photograph — not a photograph of the Aurum atelier. */
const ATELIER_IMG = "/images/tailoring-atelier.jpg";
export function Story() {
  return (
      <section id="story" className="scroll-mt-24 border-t border-line bg-ink py-14 sm:py-16 md:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <div className="relative">
                <div className="overflow-hidden">
                  <Image
                    src={ATELIER_IMG}
                    alt="Brown paper pattern pieces, tailor's chalk, a ruler and shears on black cloth — licensed stock photograph, not the Aurum Bespoke atelier"
                    loading="lazy"
                    decoding="async"
                    width={900}
                    height={1125}
                    className="mx-auto aspect-[4/5] w-full max-w-lg object-cover"
                  />
                </div>
                {/* corner frame */}
                <span aria-hidden className="pointer-events-none absolute -inset-3 border border-gold/20" />
                <div className="absolute bottom-4 left-4 right-4 border border-gold/30 bg-ink/85 px-4 py-3 backdrop-blur-sm sm:bottom-5 sm:left-5 sm:right-5 sm:px-5">
                  <p className="font-display text-base text-bone sm:text-lg">Pattern, chalk and shears</p>
                  <p className="text-[12px] uppercase tracking-[0.2em] text-gold/80">Private appointments · Bengaluru</p>
                </div>
              </div>
            </Reveal>

            <div className="mx-auto max-w-xl">
              <Reveal>
                <Eyebrow>The House of Aurum Bespoke</Eyebrow>
              </Reveal>
              <Reveal>
                <h2 className="mt-5 font-display text-[2rem] leading-[1.08] text-bone sm:text-4xl md:text-5xl">
                  We bring the atelier to your table.
                </h2>
              </Reveal>
              <Reveal>
                <p className="mt-6 text-[15px] leading-relaxed text-mute">
                  Aurum Bespoke is an appointment-only tailoring house in Bengaluru.
                  Consultations, measurements and fittings are arranged at your home or
                  office, with each commission planned around your garment, fit and occasion.
                </p>
              </Reveal>

              <Reveal>
                <figure className="mt-8 border-l-2 border-gold/50 pl-5 sm:pl-6">
                  <blockquote className="font-display text-xl italic leading-snug text-bone sm:text-2xl">
                    “True luxury isn’t about the price tag — it’s about the precision in
                    every stitch, and the confidence you feel in something made just for you.”
                  </blockquote>
                  <figcaption className="mt-4 text-[12px] uppercase tracking-[0.2em] text-gold">
                    Mohammed Ghouse — Founder
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal>
                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[12px] uppercase tracking-[0.18em] text-body">
                  <span>Private appointments</span>
                  <span className="h-3 w-px bg-line" />
                  <span>Home or office visits</span>
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-10">
                  <Button href="#process" variant="ghost">
                    Discover the process
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
  );
}
