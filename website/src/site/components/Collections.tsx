import { COLLECTIONS, formatINR } from "../lib/site";
import { Container, Eyebrow, Reveal } from "./ui";
import { CommissionLink } from "./CommissionLink";

const FEATURED_COLLECTION_IDS = new Set([
  "business-suits",
  "wedding-suits",
  "tuxedos",
  "sherwanis",
  "womens-formalwear",
]);
const FEATURED_COLLECTIONS = COLLECTIONS.filter((collection) =>
  FEATURED_COLLECTION_IDS.has(collection.id),
);
const OTHER_COLLECTIONS = COLLECTIONS.filter(
  (collection) => !FEATURED_COLLECTION_IDS.has(collection.id),
);

/**
 * The service hierarchy.
 *
 * Every card links through to the consultation form with the garment
 * pre-selected, so a visitor never has to re-state what they want. Prices and
 * timelines appear only where the business has approved them — cards without
 * an approved figure say "quoted at consultation" rather than showing a number
 * we cannot stand behind.
 */
export function Collections() {
  return (
    <section
      id="collections"
      className="scroll-mt-24 border-t border-line bg-ink-2 py-14 sm:py-16 md:py-20"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Eyebrow>Garments &amp; Services</Eyebrow>
          </Reveal>
          <Reveal>
            <h2 className="mt-5 font-display text-[2.1rem] leading-[1.08] text-bone sm:text-4xl md:text-5xl">
              A wardrobe, made to measure.
            </h2>
          </Reveal>
          <Reveal>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-mute">
              Ten disciplines of tailoring, planned around your measurements, cloth and
              occasion. Images are licensed style references, not photographs of Aurum
              commissions.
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
                    alt={collection.alt}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={1200}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="text-[12px] uppercase tracking-[0.2em] text-gold">
                    {collection.tagline}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl text-bone">{collection.name}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-body/85">{collection.blurb}</p>
                  <p className="mt-3 text-[12px] uppercase tracking-[0.14em] text-gold/90">
                    {typeof collection.priceFrom === "number"
                      ? `From ${formatINR(collection.priceFrom)}`
                      : "Quoted at consultation"}
                    {typeof collection.timelineDays === "number"
                      ? ` · ${collection.timelineDays} days`
                      : ""}
                  </p>
                </div>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 border border-transparent transition-colors group-hover:border-gold/40"
                />
              </CommissionLink>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {OTHER_COLLECTIONS.map((collection) => (
            <Reveal key={collection.id}>
              <CommissionLink
                requirement={collection.name}
                className="group flex h-full min-h-24 flex-col justify-center border border-line bg-ink px-4 py-5 transition-colors hover:border-gold/50 sm:px-5"
              >
                <span className="text-[12px] uppercase tracking-[0.18em] text-gold">
                  {collection.tagline}
                </span>
                <span className="mt-1 font-display text-lg leading-tight text-bone group-hover:text-gold sm:text-xl">
                  {collection.name}
                </span>
                <span className="mt-1.5 text-[13px] leading-snug text-mute">
                  {collection.blurb}
                </span>
                <span className="mt-2 text-[12px] uppercase tracking-[0.14em] text-gold/80">
                  {typeof collection.priceFrom === "number"
                    ? `From ${formatINR(collection.priceFrom)}`
                    : "Quoted at consultation"}
                  {typeof collection.timelineDays === "number"
                    ? ` · ${collection.timelineDays} days`
                    : ""}
                </span>
              </CommissionLink>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
