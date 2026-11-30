import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { CONFIG } from "@/site/lib/site";
import { JsonLd } from "@/site/lib/jsonld";
import { Analytics, GtmNoScript } from "@/site/components/Analytics";
import { HERO_IMAGE } from "@/site/lib/site";
import { GSC_VERIFICATION } from "@/site/lib/public-config";
import "./globals.css";

// Self-hosted (latin subset, WOFF2 variable fonts) so the build and every visit
// need no third-party font request. Files live in src/app/fonts/.
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-300.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-400-italic.woff2", weight: "400 500", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = localFont({
  src: [{ path: "./fonts/jost-300.woff2", weight: "300 500", style: "normal" }],
  variable: "--font-jost",
  display: "swap",
});

const cinzel = localFont({
  src: [{ path: "./fonts/cinzel-500.woff2", weight: "500 700", style: "normal" }],
  variable: "--font-cinzel",
  display: "swap",
});

const TITLE = `${CONFIG.brand} — Bespoke Suits & Tailored Menswear in Bengaluru`;
const DESCRIPTION =
  "Aurum Bespoke is an appointment-only bespoke menswear atelier in Bengaluru. Handcrafted suits, tuxedos, sherwanis, shirts and ethnic wear, measured and fitted at your home or office. Fit that speaks before you do.";

export const metadata: Metadata = {
  metadataBase: new URL(CONFIG.websiteUrl),
  title: {
    default: TITLE,
    template: `%s | ${CONFIG.brand}`,
  },
  description: DESCRIPTION,
  applicationName: CONFIG.brand,
  authors: [{ name: CONFIG.founder }, { name: CONFIG.coFounder }],
  creator: CONFIG.brand,
  publisher: CONFIG.brand,
  category: "Bespoke Tailoring",
  keywords: [
    "bespoke suits Bangalore",
    "bespoke tailor Bengaluru",
    "custom suit Bangalore",
    "wedding sherwani Bangalore",
    "tuxedo tailoring Bangalore",
    "made to measure menswear India",
    "home tailoring service Bangalore",
    "corporate uniforms Bangalore",
    "Aurum Bespoke",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: CONFIG.brand,
    title: `${CONFIG.brand} — ${CONFIG.tagline}`,
    description: DESCRIPTION,
    url: CONFIG.websiteUrl,
    locale: "en_IN",
    images: [
      {
        url: "/brand/aurum-mark-v2.png",
        alt: `${CONFIG.brand} — ${CONFIG.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${CONFIG.brand} — ${CONFIG.tagline}`,
    description: DESCRIPTION,
    images: ["/brand/aurum-mark-v2.png"],
  },
  icons: {
    icon: [
    ],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: process.env.SITE_ENV !== "preview",
    follow: process.env.SITE_ENV !== "preview",
    googleBot: {
      index: process.env.SITE_ENV !== "preview",
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: true, address: true, email: true },
  verification: {
    google: GSC_VERIFICATION,
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru",
    "geo.position": "12.9716;77.5946",
    ICBM: "12.9716, 77.5946",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${jost.variable} ${cinzel.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://images.pexels.com" />
        <link
          rel="preload"
          as="image"
          href={HERO_IMAGE.src}
          imageSrcSet={`${HERO_IMAGE.srcMobile} 900w, ${HERO_IMAGE.src} 1920w`}
          imageSizes="100vw"
          fetchPriority="high"
        />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
      </head>
      <body className="bg-ink text-body antialiased">
        <GtmNoScript />
        {children}
        <JsonLd />
        <Analytics />
      </body>
    </html>
  );
}
