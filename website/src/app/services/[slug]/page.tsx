import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, PageShell } from "@/site/components/PageShell";
import { Button, Container } from "@/site/components/ui";
import { AskAbout } from "@/site/components/AskAbout";
import {
  CONFIG,
  PRICE_DISCLAIMER,
  PROCESS,
  SERVICE_AREAS,
  SERVICE_PAGES,
  SERVICE_PRICE_KEYS,
  PRICE_HEADING,
  priceOf,
  type PriceLine,
  TIMELINES,
  whatsappLink,
  formatINR,
} from "@/site/lib/site";

/** Fixed stitching price lines relevant to this service page, if any are listed. */
const priceLinesFor = (slug: string): PriceLine[] =>
  (SERVICE_PRICE_KEYS[slug] ?? []).map((k) => priceOf(k)).filter((p): p is PriceLine => Boolean(p));

/** Approved indicative timeline label for this service page, if one exists. */
function timelineFor(slug: string): string | undefined {
  const map: Record<string, string[]> = {
    "bespoke-suits-bangalore": ["Standard suit", "Full-canvas suit"],
    "made-to-measure-bangalore": ["Shirt"],
    "wedding-suits-bangalore": ["Tuxedo", "Sherwani", "Individual wedding suit", "Large or group wedding orders"],
    "corporate-wardrobe-bangalore": ["Standard suit"],
  };
  const labels = map[slug];
  if (!labels) return undefined;
  return labels
    .map((label) => TIMELINES.find((t) => t.label === label))
    .filter((t): t is (typeof TIMELINES)[number] => Boolean(t))
    .map((t) =>
      t.days === null
        ? `${t.label.toLowerCase()} — ${(t.note ?? "confirmed at consultation").toLowerCase()}`
        : `${t.label.toLowerCase()} ${t.days} days`,
    )
    .join(" · ");
}

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICE_PAGES.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

function getService(slug: string) {
  return SERVICE_PAGES.find((item) => item.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getService((await params).slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: `/services/${item.slug}/` },
    openGraph: {
      title: item.title,
      description: item.description,
      url: `${CONFIG.websiteUrl}/services/${item.slug}/`,
      images: [
        {
          url: item.image ?? "/brand/og-image.jpg",
          alt: item.image ? (item.imageAlt ?? item.name) : "Aurum Bespoke — bespoke tailoring in Bengaluru",
        },
      ],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const item = getService((await params).slug);
  if (!item) notFound();

  const url = `${CONFIG.websiteUrl}/services/${item.slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: CONFIG.websiteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: `${CONFIG.websiteUrl}/#collections` },
        { "@type": "ListItem", position: 3, name: item.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}/#service`,
      name: `${item.name} in Bangalore`,
      description: item.description,
      url,
      provider: { "@id": `${CONFIG.websiteUrl}/#organisation` },
      serviceType: item.name,
      areaServed: SERVICE_AREAS.map((name) => ({
        "@type": "Place",
        name,
        address: {
          "@type": "PostalAddress",
          addressLocality: name,
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
      })),
      offers: priceLinesFor(item.slug).length
        ? priceLinesFor(item.slug).map((line) => ({
            "@type": "Offer",
            name: line.label,
            priceCurrency: "INR",
            price: line.amount,
            description: PRICE_DISCLAIMER,
            itemOffered: { "@type": "Service", name: line.label },
          }))
        : {
            "@type": "Offer",
            priceCurrency: "INR",
            description: "Confirmed at consultation",
          },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: item.faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];

  return (
    <PageShell
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Services" },
        { label: item.name },
      ]}
    >
      <PageHero
        eyebrow={`${item.eyebrow} · Bengaluru`}
        title={`${item.name} in Bangalore`}
        intro={item.lead}
        actions={
          <>
            <Button href={`/booking/?requirement=${encodeURIComponent(item.name)}`}>Book consultation</Button>
            <Button href={whatsappLink(`Hello Aurum Bespoke, I'd like to discuss ${item.name}.`)} variant="ghost">
              Ask on WhatsApp
            </Button>
          </>
        }
      />

      {item.image ? (
        <section className="border-t border-line bg-ink py-10 sm:py-12">
          <Container>
            <figure className="overflow-hidden border border-line">
              <Image
                src={item.image}
                alt={item.imageAlt ?? item.name}
                width={1000}
                height={1500}
                loading="lazy"
                decoding="async"
                className="h-[72vw] max-h-[560px] w-full object-cover object-[center_35%]"
              />
              <figcaption className="border-t border-line bg-ink-2 px-4 py-2 text-[12px] uppercase tracking-[0.18em] text-mute">
                {item.imageCredit ?? "Licensed stock photograph — not an Aurum Bespoke commission"}
              </figcaption>
            </figure>
          </Container>
        </section>
      ) : null}

      <section className="border-t border-line bg-ink py-12 sm:py-14">
        <Container>
          <p className="text-[12px] uppercase tracking-[0.25em] text-gold">{PRICE_HEADING}</p>
          {priceLinesFor(item.slug).length ? (
            <>
              <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {priceLinesFor(item.slug).map((line) => (
                  <div key={line.key} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                    <dt className="text-[15px] text-body">{line.label}</dt>
                    <dd className="font-display text-2xl text-gold">{formatINR(line.amount)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[13px] text-mute">{PRICE_DISCLAIMER}</p>
            </>
          ) : (
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-body">
              The price for this service is confirmed at consultation once the garment, construction and
              detailing are agreed. {PRICE_DISCLAIMER}
            </p>
          )}
        </Container>
      </section>

      <section className="border-t border-line bg-ink py-14 sm:py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.7fr)] lg:gap-12">
          <article>
            <p className="max-w-2xl text-[15px] leading-relaxed text-mute">{item.short}</p>
            <ul className="mt-8 space-y-3 text-[15px] text-body">
              {item.includes.map((entry) => (
                <li key={entry} className="border-b border-line/70 pb-3">
                  {entry}
                </li>
              ))}
            </ul>

            {item.sections.map(([title, text]) => (
              <section key={title} className="mt-12">
                <h2 className="font-display text-3xl text-bone sm:text-4xl">{title}</h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mute">{text}</p>
              </section>
            ))}

            <section className="mt-12">
              <h2 className="font-display text-3xl text-bone sm:text-4xl">The Aurum Bespoke process</h2>
              <div className="mt-6 space-y-5">
                {PROCESS.map((step) => (
                  <div key={step.no}>
                    <h3 className="font-display text-xl text-gold">
                      {step.no} · {step.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-mute">{step.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <AskAbout subject={item.name.toLowerCase()} className="mt-12" />

            <section className="mt-12">
              <h2 className="font-display text-3xl text-bone sm:text-4xl">Frequently asked questions</h2>
              <div className="mt-6 divide-y divide-line border-y border-line">
                {item.faqs.map(([q, a]) => (
                  <details key={q} className="py-5">
                    <summary className="cursor-pointer font-display text-xl text-bone">{q}</summary>
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-mute">{a}</p>
                  </details>
                ))}
              </div>
            </section>

            <p className="mt-10 text-[15px] leading-relaxed text-mute">
              Continue with{" "}
              <Link href="/journal/bespoke-vs-made-to-measure" className="text-gold hover:text-gold-2">
                bespoke vs made-to-measure
              </Link>
              , the{" "}
              <Link href="/journal/best-suit-fabrics-bangalore-weather" className="text-gold hover:text-gold-2">
                Bangalore fabric guide
              </Link>
              , or{" "}
              <Link href="/about/" className="text-gold hover:text-gold-2">
                the atelier story
              </Link>
              .
            </p>
          </article>

          <aside className="h-max border border-line bg-ink-2 p-7 lg:sticky lg:top-28">
            <p className="text-[12px] uppercase tracking-[0.25em] text-gold">At a glance</p>
            <h2 className="mt-4 font-display text-3xl text-bone">{item.name}</h2>
            <ul className="mt-6 space-y-3 text-[14px] text-mute">
              <li>Bengaluru doorstep service</li>
              <li>Home or office consultation</li>
              <li>Individual measurement and order records</li>
              <li>Your fabric assessed before cutting</li>
              <li className="text-gold">
                {priceLinesFor(item.slug).length
                  ? "Fixed stitching prices — fabric not included"
                  : "Price confirmed at consultation"}
              </li>
              {timelineFor(item.slug) && <li>{timelineFor(item.slug)}</li>}
              <li>Delivery schedule confirmed before work begins</li>
            </ul>
            <p className="mt-6 text-[14px] text-body">
              <a href={CONFIG.phoneHref} className="text-gold hover:text-gold-2">
                {CONFIG.phoneDisplay}
              </a>
              <br />
              {CONFIG.email}
            </p>
            <Button href="/booking/" className="mt-8 w-full">
              Request appointment
            </Button>
          </aside>
        </Container>
      </section>

      <section className="border-t border-line bg-ink-2 py-16 sm:py-20">
        <Container>
          <p className="text-[12px] uppercase tracking-[0.25em] text-gold">Related services</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {SERVICE_PAGES.filter((service) => service.slug !== item.slug).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="border border-line px-4 py-3 text-[12px] uppercase tracking-[0.16em] text-body transition-colors hover:border-gold hover:text-gold"
              >
                {service.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {schema.map((value, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }}
        />
      ))}
    </PageShell>
  );
}
