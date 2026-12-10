import { COLLECTIONS, priceSummary } from "../lib/site";
import { Container, Eyebrow, Reveal } from "./ui";
import { CommissionLink } from "./CommissionLink";

/**
 * The service hierarchy.
 *
 * Every card links through to the consultation form with the garment
 * pre-selected. Cards show fixed stitching prices only where the owner has
 * approved them; garments without a listed price say so plainly. Cards only
 * carry a photograph where a compliant, accurate one exists — otherwise they
 * use a typographic panel rather than a misleading picture.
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
              Each garment is planned around your measurements, cloth and occasion. Stitching
              prices are fixed and exclude fabric.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {COLLECTIONS.map((collection, index) => {
            const prices = collection.priceKeys ? priceSummary(collection.priceKeys) : "";
            return (
              <Reveal key={collection.id}>
                <CommissionLink
                  requirement={collection.name}
                  className="group flex h-full flex-col overflow-hidden border border-line bg-ink transition-colors hover:border-gold/50"
                >
                  {collection.image ? (
                    <span className="relative block aspect-[4/3] overflow-hidden">
                      <img
                        src={collection.image}
                        alt={collection.alt ?? ""}
                        loading="lazy"
                        decoding="async"
                        width={800}
                        height={600}
                        className="h-full w-full object-cover object-[center_30%]"
                      />
                    </span>
                  ) : (
                    <span
                      aria-hidden
                      className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-ink-3 to-ink"
                    >
                      <span className="font-display text-7xl text-gold/25">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="absolute inset-3 border border-gold/15" />
                    </span>
                  )}
                  <span className="px-5 pt-5 text-[12px] uppercase tracking-[0.2em] text-gold">
                    {collection.tagline}
                  </span>
                  <h3 className="mt-1 px-5 font-display text-2xl leading-tight text-bone group-hover:text-gold">
                    {collection.name}
                  </h3>
                  <p className="mt-2 px-5 text-[13px] leading-relaxed text-mute">{collection.blurb}</p>
                  <p className="mt-auto px-5 pb-5 pt-4 text-[12px] uppercase leading-relaxed tracking-[0.12em] text-gold/90">
                    {prices || "Confirmed at consultation"}
                    {typeof collection.timelineDays === "number" ? ` · ${collection.timelineDays} days` : ""}
                  </p>
                </CommissionLink>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
