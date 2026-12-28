import type { Metadata } from "next";
import { Navbar } from "@/site/components/Navbar";
import { CONFIG } from "@/site/lib/site";
import { Hero } from "@/site/components/Hero";
import { Story } from "@/site/components/Story";
import { Suits } from "@/site/components/Suits";
import { WhyBespoke } from "@/site/components/WhyBespoke";
import { Collections } from "@/site/components/Collections";
import { Pricing } from "@/site/components/Pricing";
import { FabricPolicy } from "@/site/components/FabricPolicy";
import { Portfolio } from "@/site/components/Portfolio";
import { Reviews } from "@/site/components/Reviews";
import { Process } from "@/site/components/Process";
import { FAQSection } from "@/site/components/FAQ";
import { Booking } from "@/site/components/Booking";
import { Contact } from "@/site/components/Contact";
import { Footer } from "@/site/components/Footer";
import { FloatingActions, MobileActionBar } from "@/site/components/Shell";

/**
 * Homepage metadata.
 *
 * This route previously exported no metadata at all, so it inherited the shared
 * layout's title and description and had no page-level canonical of its own. The
 * description now states the confirmed two-piece pricing, which is the fact most
 * likely to be quoted from a search result or a social preview.
 *
 * `images` is repeated deliberately: setting `openGraph` on a page replaces the
 * inherited object rather than deep-merging into it, so omitting `images`
 * silently drops og:image from the homepage. That was verified in built output —
 * og:title, og:description and og:url survived while og:image disappeared, which
 * would leave a shared link with no photograph. The file referenced is the
 * existing, unmodified /brand/og-image.jpg.
 */
export const metadata: Metadata = {
  title: {
    absolute: `${CONFIG.brand} — Bespoke Suits & Tailoring in Bengaluru | ${CONFIG.shortTagline}`,
  },
  description:
    "Appointment-only bespoke tailoring in Bengaluru. A two-piece suit — jacket and trouser together — is one fixed stitching charge: ₹12,500 half canvas or ₹20,000 full canvas. Tuxedos, overcoats, sherwanis, kurtas and shirts, measured and fitted at your home or office. Fabric not included.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: CONFIG.websiteUrl,
    siteName: CONFIG.brand,
    locale: "en_IN",
    title: `${CONFIG.brand} — Bespoke Suits & Tailoring in Bengaluru`,
    description:
      "A two-piece suit — jacket and trouser together — is one fixed stitching charge: ₹12,500 half canvas or ₹20,000 full canvas. Private home or office consultations across Bengaluru. Fabric not included.",
    images: [
      {
        url: "/brand/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${CONFIG.brand} — ${CONFIG.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CONFIG.brand} — Bespoke Suits & Tailoring in Bengaluru`,
    description:
      "A two-piece suit — jacket and trouser together — is one fixed stitching charge: ₹12,500 half canvas or ₹20,000 full canvas. Fabric not included.",
    images: ["/brand/og-image.jpg"],
  },
};

/**
 * Section order is deliberate: commercial-intent content (services, pricing)
 * sits above the fold-adjacent areas so a phone visitor reaches a decision
 * point without scrolling through a long promotional run. Consultation access
 * is persistent via the mobile action bar and floating WhatsApp control.
 */
export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-gold focus:px-5 focus:py-3 focus:text-[12px] focus:uppercase focus:tracking-[0.2em] focus:text-ink"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Story />
        <Collections />
        <Pricing />
        <Suits />
        <WhyBespoke />
        <FabricPolicy />
        <Portfolio />
        <Process />
        <Reviews />
        <FAQSection />
        <Booking />
        <Contact />
      </main>

      <Footer />

      {/* spacer so the mobile action bar never covers the footer */}
      <div aria-hidden className="h-16 lg:hidden" />

      <FloatingActions />
      <MobileActionBar />
    </>
  );
}
