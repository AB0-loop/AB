import { Navbar } from "@/site/components/Navbar";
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
import { FAQ } from "@/site/lib/site";
import { Booking } from "@/site/components/Booking";
import { Contact } from "@/site/components/Contact";
import { Footer } from "@/site/components/Footer";
import { FloatingActions, MobileActionBar } from "@/site/components/Shell";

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }).replace(/</g, "\\u003c"),
          }}
        />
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
