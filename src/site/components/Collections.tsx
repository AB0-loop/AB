import { COLLECTIONS } from "../lib/site";
import { COLLECTION_PRICING } from "../lib/commercial";
import { Container, Eyebrow, Reveal } from "./ui";
import { CommissionLink } from "./CommissionLink";

/** Approved starting price where one exists; otherwise the honest default. */
function priceLine(id: string): string {
  return COLLECTION_PRICING[id]?.line ?? "Quoted after consultation";
}

/**
 * The collections, one card per category.
 *
 * Categories with two (or three) reference photographs show them side by side,
 * so the garment, cloth and silhouette can be compared within the card. Every
 * image is a licensed reference, not a photograph of an Aurum commission.
 */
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
              where approved; every final quotation follows your consultation. Images are licensed style references,
              not photographs of Aurum commissions.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {COLLECTIONS.map((collection) => (
            <Reveal key={collection.id}>
              <CommissionLink
                requirement={collection.name}
                className="group relative block h-full overflow-hidden border border-line"
              >
                <div className="relative flex aspect-[4/3] overflow-hidden">
                  {collection.images.map((src, index) => (
                    <img
                      key={src}
                      src={src}
                      alt={
                        collection.images.length > 1
                          ? `${collection.name} — reference ${index + 1} of ${collection.images.length}`
                          : `Illustrative style reference for ${collection.name}`
                      }
                      loading="lazy"
                      decoding="async"
                      width={600}
                      height={450}
                      className="h-full min-w-0 flex-1 object-cover"
                    />
                  ))}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="text-xs uppercase tracking-[0.25em] text-gold">{collection.tagline}</span>
                  <h3 className="mt-1.5 font-display text-2xl text-bone">{collection.name}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-body/90">{collection.blurb}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-gold">{priceLine(collection.id)}</p>
                </div>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 border border-transparent transition-colors group-hover:border-gold/40"
                />
              </CommissionLink>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
