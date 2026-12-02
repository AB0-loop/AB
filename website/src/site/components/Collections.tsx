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

/** Five featured cards fill two complete rows: three across, then two wide. */
const FEATURED_SPAN = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "sm:col-span-2 lg:col-span-3"];
const FEATURED_ASPECT = [
  "aspect-[4/5]",
  "aspect-[4/5]",
  "aspect-[4/5]",
  "aspect-[4/5] lg:aspect-[16/10]",
  "aspect-[4/5] sm:aspect-[16/9] lg:aspect-[16/10]",
];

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

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
          {FEATURED_COLLECTIONS.map((collection, index) => (
            <div key={collection.id} className={FEATURED_SPAN[index] ?? "lg:col-span-2"}>
            <Reveal>
              <CommissionLink
                requirement={collection.name}
                className="group relative block h-full overflow-hidden border border-line"
              >
                <div className={`relative overflow-hidden ${FEATURED_ASPECT[index] ?? "aspect-[4/5]"}`}>
                  <img
                    src={collection.image}
                    alt={collection.alt}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={1200}
                    className={`h-full w-full object-cover ${index >= 3 ? "object-[center_28%]" : ""}`}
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
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {OTHER_COLLECTIONS.map((collection) => (
            <Reveal key={collection.id}>
              <CommissionLink
                requirement={collection.name}
                className="group flex h-full flex-col overflow-hidden border border-line bg-ink transition-colors hover:border-gold/50"
              >
                <span className="relative block aspect-[16/10] overflow-hidden sm:aspect-[3/4]">
                  <img
                    src={collection.image}
                    alt={collection.alt}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={1200}
                    className="h-full w-full object-cover object-[center_30%]"
                  />
                </span>
                <span className="px-4 pt-4 text-[12px] uppercase tracking-[0.18em] text-gold sm:px-5">
                  {collection.tagline}
                </span>
                <span className="mt-1 px-4 font-display text-lg leading-tight text-bone group-hover:text-gold sm:px-5 sm:text-xl">
                  {collection.name}
                </span>
                <span className="mt-1.5 px-4 text-[13px] leading-snug text-mute sm:px-5">
                  {collection.blurb}
                </span>
                <span className="mt-auto px-4 pb-5 pt-3 text-[12px] uppercase tracking-[0.14em] text-gold/80 sm:px-5">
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
