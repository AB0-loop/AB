import { Container, Eyebrow, Reveal, Button } from "./ui";

const ATELIER_IMG = "/images/atelier-three-piece.jpg";
export function Story() {
  return (
      <section id="story" className="scroll-mt-24 border-t border-line bg-ink py-14 sm:py-16 md:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <div className="relative">
                <div className="overflow-hidden">
                  <img
                    src={ATELIER_IMG}
                    alt="Man in a checked three-piece suit, lit against a dark background. Illustrative reference, not an Aurum Bespoke commission."
                    loading="lazy"
                    decoding="async"
                    className="mx-auto aspect-[4/5] w-full max-w-lg object-cover"
                  />
                </div>
                {/* corner frame */}
                <span aria-hidden className="pointer-events-none absolute -inset-3 border border-gold/20" />
                <div className="absolute bottom-4 left-4 right-4 border border-gold/30 bg-ink/85 px-4 py-3 backdrop-blur-sm sm:bottom-5 sm:left-5 sm:right-5 sm:px-5">
                  <p className="font-display text-base text-bone sm:text-lg">Illustrative tailoring reference</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-gold/80">Private appointments · Bengaluru</p>
                </div>
              </div>
            </Reveal>

            <div className="mx-auto max-w-xl">
              <Reveal>
                <Eyebrow>The House of Aurum Bespoke</Eyebrow>
              </Reveal>
              <Reveal>
                <h2 className="mt-5 font-display text-[2rem] leading-[1.08] text-bone sm:text-4xl md:text-5xl">
                  An atelier built around you.
                </h2>
              </Reveal>
              <Reveal>
                <p className="mt-6 text-[15px] leading-relaxed text-mute">
                  Aurum Bespoke is an appointment-only menswear service in Bengaluru.
                  Consultations, measurements and fittings are arranged at your home or
                  office, with each commission planned around your garment, fit and occasion.
                  Hundreds of happy clients have been dressed here, and the masters who cut
                  and finish each garment bring more than fifteen years to the bench.
                </p>
              </Reveal>

              <Reveal>
                <figure className="mt-8 border-l-2 border-gold/50 pl-5 sm:pl-6">
                  <blockquote className="font-display text-xl italic leading-snug text-bone sm:text-2xl">
                    “True luxury isn’t about the price tag — it’s about the precision in
                    every stitch, and the confidence you feel in something made just for you.”
                  </blockquote>
                  <figcaption className="mt-4 text-xs uppercase tracking-[0.2em] text-gold">
                    Mohammed Ghouse — Founder
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal>
                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.18em] text-body">
                  <span>Hundreds of happy clients</span>
                  <span className="h-3 w-px bg-line" />
                  <span>15+ years at the bench</span>
                  <span className="h-3 w-px bg-line" />
                  <span>Private, by appointment</span>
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
