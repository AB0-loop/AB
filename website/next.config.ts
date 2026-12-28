import type { NextConfig } from "next";

/**
 * DEPLOY_TARGET=static produces the pre-rendered `out/` directory that the
 * Cloudflare Worker serves from the edge. Unset, it builds the normal Node
 * server used in development and on any Node host.
 */
const isStatic = process.env.DEPLOY_TARGET === "static";

/**
 * Build-time visibility for blank public configuration.
 *
 * A defined-but-empty NEXT_PUBLIC_* variable silently discards the default in
 * src/site/lib/public-config.ts (see the note on pub() there). That failure mode
 * took analytics and the email enquiry path offline in production with no error
 * anywhere. The values now resolve correctly regardless, but any blank variable
 * is reported at build time so it cannot pass unnoticed again.
 *
 * Deliberately a warning rather than a hard failure: it must never block a
 * legitimate deploy. Escalate to an error once the build .env no longer carries
 * empty NEXT_PUBLIC_* lines.
 */
const PUBLIC_VARS = [
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_GA_ID",
  "NEXT_PUBLIC_GTM_ID",
  "NEXT_PUBLIC_CLARITY_ID",
  "NEXT_PUBLIC_GSC_VERIFICATION",
  "NEXT_PUBLIC_WEB3FORMS_KEY",
  "NEXT_PUBLIC_INDEXNOW_KEY",
];
const blank = PUBLIC_VARS.filter((key) => key in process.env && !(process.env[key] ?? "").trim());
if (blank.length > 0) {
  console.warn(
    "\n[next.config] WARNING: the following variables are defined but EMPTY, so their " +
      "committed defaults are being used instead:\n  - " +
      blank.join("\n  - ") +
      "\nRemove the empty lines from the build .env, or set real values. " +
      "An empty NEXT_PUBLIC_WEB3FORMS_KEY disables the email enquiry path.\n",
  );
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  ...(isStatic ? { output: "export" as const, trailingSlash: true } : {}),
    images: {
      formats: ["image/avif", "image/webp"],
      // Cloudflare serves the export as plain files; Next's optimiser is not present.
      unoptimized: isStatic,
      // All imagery is self-hosted under /public/images, so no remote image
      // origins are permitted. The previous Pexels entries were dead config
      // once hotlinking was removed.
    },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/brand/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      // Crawl files must always be fresh, cacheable at the edge, and indexable.
      {
        source: "/:file(sitemap.xml|robots.txt|llms.txt|llms-full.txt|brand.json|entity.json|manifest.webmanifest)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
          },
          { key: "X-Robots-Tag", value: "all" },
        ],
      },
      // Never let form endpoints be cached or indexed.
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default isStatic
  ? { ...nextConfig, headers: undefined }
  : nextConfig;
