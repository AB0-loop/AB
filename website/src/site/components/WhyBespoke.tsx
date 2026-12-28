import Image from "next/image";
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
          title="What we do — and what we don’t."
          intro="Four commitments the house can keep: we come to you, we assess your cloth before we accept it, we give you estimates rather than promises, and every commission includes one complimentary post-delivery alteration."
        />

        <figure className="relative mt-10 overflow-hidden border border-line sm:mt-14">
          <Image
            src="/images/canvas-front-detail.jpg"
            alt="Jacket front showing the canvas interlining and white basting stitches before finishing — licensed stock photograph"
            loading="lazy"
            decoding="async"
            width={1100}
            height={1650}
            className="h-[56vw] max-h-[420px] w-full object-cover object-[center_40%]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/75 to-transparent px-6 pb-6 pt-12 text-[13px] leading-relaxed text-body sm:px-8">
            The canvas inside a jacket — the work nobody sees, and the work that decides how the garment sits over time.
          </figcaption>
        </figure>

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
