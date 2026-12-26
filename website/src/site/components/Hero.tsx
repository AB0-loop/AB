import { CONFIG, HERO_IMAGE } from "../lib/site";
import { Container, Eyebrow } from "./ui";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/*
        Self-hosted hero image (no third-party hotlinking). It is the LCP
        element: eager, high priority, and preloaded with an art-directed
        mobile crop in the document head.

        alt is deliberately empty: this is a decorative background behind the
        headline, so exposing it to assistive technology would only add noise.
        The subject is described in the page copy instead.
      */}
      <picture>
        <source media="(max-width: 640px)" srcSet={HERO_IMAGE.srcMobile} />
        <img
          src={HERO_IMAGE.src}
          alt=""
          aria-hidden
          fetchPriority="high"
          decoding="async"
          width={1920}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      {/* Readability overlays */}
      <div className="absolute inset-0 bg-ink/72" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-transparent to-transparent" />

      <Container className="relative z-10 py-28">
        <div className="mx-auto max-w-4xl text-center">
          <Eyebrow>Bespoke Tailoring · Bengaluru</Eyebrow>

          <h1 className="mt-7 font-display text-[2.9rem] leading-[0.98] text-bone text-shadow-soft sm:text-7xl lg:text-[5.4rem]">
            <span className="block">The fit that speaks</span>
            <span className="block text-gold">before you do.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
            Suits, tuxedos, sherwanis, shirts and women&apos;s formalwear, cut from a pattern
            drafted for one person. Cloth and fabric options are discussed, the measurements are
            taken at your door, and the trial happens in your own mirror — where a private appointment is confirmed.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#booking"
              className="inline-flex min-h-[52px] items-center justify-center bg-gold px-9 py-4 text-[13px] font-medium uppercase tracking-[0.18em] text-ink hover:bg-gold-2"
            >
              Book a Consultation
            </a>
            <a
              href="#collections"
              className="inline-flex min-h-[52px] items-center justify-center border border-gold/30 px-9 py-4 text-[13px] font-medium uppercase tracking-[0.18em] text-bone hover:border-gold hover:bg-gold hover:text-ink"
            >
              Explore Garments
            </a>
          </div>

          {/* 12px minimum — 11px failed legibility checks at 320px */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[12px] uppercase tracking-[0.18em] text-mute">
            <span>By appointment only</span>
            <span className="h-3 w-px bg-line" />
            <span>Doorstep service</span>
            <span className="h-3 w-px bg-line" />
            <span>Fixed stitching prices</span>
          </div>
        </div>
      </Container>

      <span className="sr-only">{CONFIG.tagline}</span>
    </section>
  );
}
