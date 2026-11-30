"use client";

import { useState } from "react";
import Link from "next/link";
import { STYLE_GUIDES, STYLE_GUIDE_NOTE, type StyleGuide as StyleGuideItem } from "../lib/site";
import { Container, Eyebrow, Reveal } from "./ui";

/**
 * Guides shown before the visitor asks for more.
 *
 * All ten would stack into roughly nine screens of scrolling on a phone, ahead
 * of the booking form. The rest load on request, and the filters narrow by time
 * of day so a visitor can reach the one occasion they came for.
 */
const INITIAL_COUNT = 3;
const FILTERS = ["All", "Morning", "Daytime", "Evening", "Formal"] as const;
type Filter = (typeof FILTERS)[number];

const TIME_OF_DAY: Record<StyleGuideItem["timeOfDay"], string> = {
  Morning: "Morning",
  Daytime: "Daytime",
  Evening: "Evening",
  Formal: "Formal occasion",
};

/**
 * Styling and occasion guidance.
 *
 * Each entry answers one genuine question a client asks before commissioning a
 * garment: what to wear, when, and why. It is deliberately short — the point is
 * to help someone decide, then bring them to a consultation, not to publish a
 * magazine. The note under the grid states that none of this is a rule.
 */
export function StyleGuide() {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);

  const matches = STYLE_GUIDES.filter((g) => filter === "All" || g.timeOfDay === filter);
  const visible = expanded ? matches : matches.slice(0, INITIAL_COUNT);
  const hidden = matches.length - visible.length;

  function choose(next: Filter) {
    setFilter(next);
    setExpanded(false);
  }

  return (
    <section
      id="styling"
      className="scroll-mt-24 border-t border-line bg-ink py-14 sm:py-16 md:py-20"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Eyebrow>Styling &amp; Occasions</Eyebrow>
          </Reveal>
          <Reveal>
            <h2 className="mt-5 font-display text-[2.1rem] leading-[1.08] text-bone sm:text-4xl md:text-5xl">
              What to wear, and when.
            </h2>
          </Reveal>
          <Reveal>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-mute">
              Short guidance on the occasions our clients ask about most — the garment, a colour and cloth to
              consider, the detail that matters, and the reason behind it.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => choose(f)}
              aria-pressed={filter === f}
              className={
                filter === f
                  ? "min-h-11 border border-gold bg-gold px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-ink"
                  : "min-h-11 border border-line px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-body transition-colors hover:border-gold hover:text-gold"
              }
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {visible.map((guide) => (
            <Reveal key={guide.id}>
              <article className="group flex h-full flex-col overflow-hidden border border-line bg-ink-2">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={guide.image}
                    alt={guide.alt}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute left-0 top-0 bg-ink/85 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-gold">
                    {TIME_OF_DAY[guide.timeOfDay]}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-display text-xl leading-tight text-bone sm:text-2xl">{guide.occasion}</h3>

                  <dl className="mt-5 space-y-3 text-[14px] leading-relaxed">
                    <div>
                      <dt className="text-xs uppercase tracking-[0.18em] text-gold">Garment</dt>
                      <dd className="mt-1 text-body">{guide.garment}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-[0.18em] text-gold">Colour &amp; cloth</dt>
                      <dd className="mt-1 text-body">
                        {guide.colour}. {guide.cloth}.
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-[0.18em] text-gold">Detail</dt>
                      <dd className="mt-1 text-mute">{guide.detail}</dd>
                    </div>
                  </dl>

                  <p className="mt-5 border-t border-line pt-5 text-[14px] leading-relaxed text-mute">
                    {guide.reason}
                  </p>

                  <div className="mt-auto border-t border-line pt-5">
                    <p className="text-[14px] font-medium text-bone">{guide.question}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-mute">{guide.answer}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {hidden > 0 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline-flex min-h-12 items-center justify-center border border-gold/40 px-8 py-3 text-xs font-medium uppercase tracking-[0.18em] text-bone transition-colors hover:border-gold hover:text-gold"
            >
              Show {hidden} more guide{hidden === 1 ? "" : "s"}
            </button>
          </div>
        )}

        <Reveal>
          <div className="mt-8 border border-line bg-ink-2 p-6 sm:p-8">
            <p className="max-w-3xl text-[14px] leading-relaxed text-mute">{STYLE_GUIDE_NOTE}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/booking/"
                className="inline-flex min-h-12 items-center justify-center bg-gold px-6 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-2"
              >
                Book a consultation
              </Link>
              <Link
                href="/journal/bespoke-vs-made-to-measure/"
                className="inline-flex min-h-12 items-center justify-center border border-gold/40 px-6 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-bone transition-colors hover:border-gold hover:text-gold"
              >
                Bespoke vs made-to-measure
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
