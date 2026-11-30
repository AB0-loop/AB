import Link from "next/link";
import { COLLECTIONS } from "../lib/site";
import {
  COLLECTION_PRICING,
  WOMENS_IMAGE,
  WOMENS_REQUIREMENT,
  WOMENS_SERVICE_PATH,
} from "../lib/commercial";
import { Container, Eyebrow, Reveal } from "./ui";
import { CommissionLink } from "./CommissionLink";

const FEATURED_COLLECTION_IDS = new Set(["business-suits", "wedding-suits", "tuxedos"]);
const FEATURED_COLLECTIONS = COLLECTIONS.filter((collection) => FEATURED_COLLECTION_IDS.has(collection.id));
const OTHER_COLLECTIONS = COLLECTIONS.filter((collection) => !FEATURED_COLLECTION_IDS.has(collection.id));

/** Approved starting price where one exists; otherwise the honest default. */
function priceLine(id: string): string {
  return COLLECTION_PRICING[id]?.line ?? "Quoted after consultation";
}

export function Collections() {
  return (
    <section id="collections" className="scroll-mt-24 border-t border-line bg-ink-2 py-14 sm:py-16 md:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <div>
            <Reveal>
              <Eyebrow>The Collections</Eyebrow>
            </Reveal>
            <Reveal>
              <h2 className="mt-5 font-display text-[2.1rem] leading-[1.08] text-bone sm:text-4xl md:text-5xl">
                A wardrobe, made to measure.
              </h2>
            </Reveal>
          </div>
          <Reveal>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-mute">
              Tailoring disciplines planned around your measurements, cloth and occasion. Starting prices are shown
              where approved; every final quotation follows your consultation. Images are illustrative references,
              not photographs of Aurum commissions.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {FEATURED_COLLECTIONS.map((collection) => (
            <Reveal key={collection.id}>
              <CommissionLink
                requirement={collection.name}
                className="group relative block h-full overflow-hidden border border-line"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={collection.image}
                    alt={`Illustrative style reference for ${collection.name}`}
                    loading="lazy"
                    decoding="async"
                    width={900}
                    height={1200}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gold sm:text-[11px]">
                    {collection.tagline}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl text-bone">{collection.name}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-body/90">{collection.blurb}</p>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-gold">{priceLine(collection.id)}</p>
                </div>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 border border-transparent transition-colors group-hover:border-gold/40"
                />
              </CommissionLink>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {OTHER_COLLECTIONS.map((collection) => (
            <Reveal key={collection.id}>
              <CommissionLink
                requirement={collection.name}
                className="group flex h-full min-h-24 flex-col justify-center border border-line bg-ink px-4 py-4 transition-colors hover:border-gold/50 sm:px-5"
              >
                <span className="text-[9px] uppercase tracking-[0.18em] text-gold sm:text-[10px]">
                  {collection.tagline}
                </span>
                <span className="mt-1 font-display text-lg leading-tight text-bone group-hover:text-gold sm:text-xl">
                  {collection.name}
                </span>
                <span className="mt-1 text-[12px] leading-snug text-mute">{collection.blurb}</span>
                <span className="mt-2 text-[10px] uppercase tracking-[0.14em] text-gold">{priceLine(collection.id)}</span>
              </CommissionLink>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-5 grid overflow-hidden border border-line bg-ink sm:grid-cols-[0.9fr_1.1fr]">
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-auto sm:min-h-72">
              <img
                src={WOMENS_IMAGE.src}
                alt={WOMENS_IMAGE.alt}
                width={WOMENS_IMAGE.width}
                height={WOMENS_IMAGE.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold sm:text-[11px]">For women</span>
              <h3 className="mt-2 font-display text-3xl text-bone sm:text-4xl">Women&rsquo;s Formal Wear</h3>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-mute">
                Tailored formal jackets, trousers and coordinated separates for work, occasions and ceremonies, cut to
                your measurements after a private consultation.
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-gold">Quoted after consultation</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={WOMENS_SERVICE_PATH}
                  className="inline-flex min-h-12 items-center justify-center border border-gold/40 px-6 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-bone transition-colors hover:border-gold hover:text-gold"
                >
                  View the service
                </Link>
                <CommissionLink
                  requirement={WOMENS_REQUIREMENT}
                  className="inline-flex min-h-12 items-center justify-center bg-gold px-6 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-2"
                >
                  Enquire
                </CommissionLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
