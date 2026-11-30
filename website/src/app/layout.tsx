import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { CONFIG } from "@/site/lib/site";
import { JsonLd } from "@/site/lib/jsonld";
import { Analytics, GtmNoScript } from "@/site/components/Analytics";
import { HERO_IMAGE } from "@/site/lib/site";
import { GSC_VERIFICATION } from "@/site/lib/public-config";
import "./globals.css";

/**
 * Brand typefaces are self-hosted variable fonts (Cormorant Garamond for
 * display, Jost for body, Cinzel for the wordmark). Self-hosting removes the
 * render-blocking request to fonts.googleapis.com and the third-party
 * connection setup, which is both faster and independent of Google's CDN.
 */
const cormorant = localFont({
  src: "../fonts/CormorantGaramond-Variable.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-cormorant",
  display: "swap",
});

const jost = localFont({
  src: "../fonts/Jost-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-jost",
  display: "swap",
});

const cinzel = localFont({
  src: "../fonts/Cinzel-Variable.woff2",
  weight: "400 900",
  style: "normal",
  variable: "--font-cinzel",
  display: "swap",
});

const TITLE = `${CONFIG.brand} — Bespoke Suits & Tailored Menswear in Bengaluru`;
const DESCRIPTION =
  "Aurum Bespoke is an appointment-only bespoke tailoring atelier in Bengaluru. Suits, tuxedos, sherwanis, shirts, ethnic wear and women's formalwear, measured and fitted at your home or office. Business suits from ₹15,000. Fit that speaks before you do.";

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
    "women's bespoke suits Bangalore",
    "ladies tailoring Bengaluru",
    "bandhgala jodhpuri Bangalore",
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
        url: "/brand/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${CONFIG.brand} — ${CONFIG.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CONFIG.brand} — ${CONFIG.tagline}`,
    description: DESCRIPTION,
    images: ["/brand/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/brand/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/brand/icon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    other: [{ rel: "icon", url: "/favicon.ico", sizes: "any" }],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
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
        {/* Imagery is self-hosted, so there is no third-party image origin to
            preconnect to. Analytics origins below are the only external hosts. */}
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
