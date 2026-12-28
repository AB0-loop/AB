import type { Metadata } from "next";
import Link from "next/link";
import { CONFIG } from "@/site/lib/site";

export const metadata: Metadata = {
  title: "Privacy & Cookies",
  description:
    "How Aurum Bespoke collects, uses and protects the information you share when you request a consultation or browse this website.",
  alternates: { canonical: "/privacy/" },
};

const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "Who we are",
    p: [
      `${CONFIG.brand} is a bespoke tailoring atelier operating in ${CONFIG.city}, founded by ${CONFIG.founder} and ${CONFIG.coFounder}. We are the data controller for the information described on this page.`,
    ],
  },
  {
    h: "What we collect",
    p: [
      "When you submit an enquiry, we receive the name, phone number, city or area, preferred date and garment requirement you provide, and your email address if you choose to give one.",
      "The booking form sends WhatsApp details only after you review and press send in WhatsApp. The email form sends data to the configured Web3Forms service, and the site may also record or forward the enquiry through its configured booking endpoint.",
      "This website does not collect garment measurements or individual customer patterns through the website. Measurements and fitting records are managed as part of the private consultation and commission process.",
      "Optional analytics do not load until you allow them. If you allow analytics, providers may collect pages viewed, approximate location derived from your IP address, device and browser type, and interactions.",
    ],
  },
  {
    h: "Why we collect it",
    p: [
      "Enquiry details are used to respond to you, arrange your appointment and fulfil your order. Analytics data is used to understand which parts of the site are useful and to improve them.",
      "We do not sell your information, and we do not use it for advertising to third parties.",
    ],
  },
  {
    h: "Analytics and session recording",
    p: [
      "With your allow choice, this site may load Google Analytics 4 and Google Tag Manager (Google LLC) and Microsoft Clarity (Microsoft Corporation). The consent choice is stored in your browser, and declining prevents those optional analytics scripts from loading through this website.",
      "You can change the choice by clearing this site's local storage. Your browser or device tracking controls may also block analytics. Declining analytics does not affect your ability to use the site or contact us.",
    ],
  },
  {
    h: "WhatsApp and messaging",
    p: [
      "The WhatsApp option opens a pre-filled message for you to review and send. If you choose to send it, the conversation is carried out on Meta's platform and is subject to WhatsApp's own privacy terms in addition to this notice.",
    ],
  },
  {
    h: "How long we keep it",
    p: [
      "Enquiry details are retained only as long as needed to respond, serve you and keep ordinary business records. Measurement and pattern records are retained to support repeat commissions and individual fitting records, subject to access and deletion requests.",
      "Optional analytics data is retained according to the selected provider's applicable controls. Database, booking-provider and review-sync retention settings must be confirmed by the owner before they are described as a specific period.",
    ],
  },
  {
    h: "Your choices",
    p: [
      `You may ask us to confirm what information we hold about you, to correct it, or to delete it. Write to ${CONFIG.email} or call ${CONFIG.phoneDisplay} and we will action your request.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-[100svh] bg-ink px-6 py-20 sm:py-28">
      <article className="mx-auto w-full max-w-2xl">
        <Link
          href="/"
          className="text-[12px] uppercase tracking-[0.25em] text-gold transition-colors hover:text-gold-2"
        >
          ← {CONFIG.brand}
        </Link>

        <h1 className="mt-8 font-display text-[2.2rem] leading-[1.05] text-bone sm:text-5xl">
          Privacy &amp; Cookies
        </h1>
        <div className="gold-rule mt-7 w-24" />
        <p className="mt-7 text-[15px] leading-relaxed text-mute">
          This notice explains what we collect when you use this website, why we collect it,
          and how you can control it.
        </p>

        <div className="mt-12 space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.h}>
              <h2 className="font-display text-2xl text-bone">{s.h}</h2>
              {s.p.map((para) => (
                <p key={para.slice(0, 40)} className="mt-3 text-[15px] leading-relaxed text-mute">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-14 border-t border-line pt-8">
          <p className="text-[13px] text-mute">
            Questions about this notice? Write to{" "}
            <a href={CONFIG.emailHref} className="text-gold transition-colors hover:text-gold-2">
              {CONFIG.email}
            </a>
            .
          </p>
          <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[12px] uppercase tracking-[0.18em] text-mute">
            <Link href="/" className="transition-colors hover:text-gold">
              Home
            </Link>
            <Link href="/#booking" className="transition-colors hover:text-gold">
              Book a consultation
            </Link>
            <Link href="/#contact" className="transition-colors hover:text-gold">
              Contact
            </Link>
          </nav>
        </div>
      </article>
    </main>
  );
}
