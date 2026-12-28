/**
 * Public configuration.
 *
 * Every value here is rendered into the HTML and visible in page source on any
 * site that uses these services — they are identifiers, not credentials. They
 * are committed deliberately so that a fresh `git clone` of a private repo
 * builds a fully working, fully tracked site with no `.env` file at all.
 *
 * Anything genuinely secret (Cloudflare API token, DATABASE_URL) lives in
 * `.env`, which is git-ignored and never bundled.
 *
 * Each value can still be overridden per-environment via `NEXT_PUBLIC_*`.
 */

/**
 * Read a public config value.
 *
 * WHY THIS EXISTS. Every identifier in this file previously used
 * `process.env.X ?? "default"`. The nullish operator only falls back on
 * `undefined` or `null` — NOT on an empty string. `scripts/launch.mjs` loads
 * `.env` and assigns `process.env[name] = value`, so a line such as
 * `NEXT_PUBLIC_GA_ID=` (exactly as documented in .env.example) produces a
 * variable that is DEFINED BUT EMPTY, and the default is silently discarded.
 *
 * That is not hypothetical: the production bundle was verified to contain none
 * of GA4, GTM, Clarity, the GSC token or the Web3Forms key, while non-env values
 * rendered normally. The consequences were that no analytics loaded even after a
 * visitor accepted the consent banner, and `Booking.tsx` hit
 * `if (!key) { setEmailStatus("error"); return; }` so the email enquiry path
 * failed for every visitor.
 *
 * `pub()` treats blank as absent. `next.config.ts` additionally warns at build
 * time about any defined-but-empty NEXT_PUBLIC_* variable, so this class of
 * silent failure cannot recur unnoticed.
 */
export function pub(key: string, fallback: string): string {
  const value = process.env[key];
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : fallback;
}

/** Canonical origin. The apex is what the live site serves and what Google has indexed. */
export const SITE_URL = pub("NEXT_PUBLIC_SITE_URL", "https://aurumbespoke.com").replace(/\/$/, "");

/** Google Analytics 4 measurement ID (stream 12006806444). */
export const GA_ID = pub("NEXT_PUBLIC_GA_ID", "G-EV18G05FL2");

/** Google Tag Manager container. */
export const GTM_ID = pub("NEXT_PUBLIC_GTM_ID", "GTM-KHDJKS67");

/** Microsoft Clarity project. */
export const CLARITY_ID = pub("NEXT_PUBLIC_CLARITY_ID", "xrid73bhko");

/** Google Search Console HTML-tag verification token. */
export const GSC_VERIFICATION = pub(
  "NEXT_PUBLIC_GSC_VERIFICATION",
  "PkXqlkx1Sh89JyATEe-P9R39otirK4hR4h3dTAjt9s8",
);

/**
 * Web3Forms access key. Their free plan only accepts browser-side submissions
 * and rejects server IPs, so this is a public form ID by design. Restrict it to
 * aurumbespoke.com under Domain Restriction in the Web3Forms dashboard.
 */
export const WEB3FORMS_KEY = pub(
  "NEXT_PUBLIC_WEB3FORMS_KEY",
  "4d160734-a357-4f16-a19b-e287f81d84c2",
);

/**
 * IndexNow key — instant URL submission to Bing, Yandex, Seznam and Naver.
 * Must match the filename served from `public/<key>.txt`.
 */
export const INDEXNOW_KEY = pub(
  "NEXT_PUBLIC_INDEXNOW_KEY",
  "382450a00fd726eefeae7c26f22e808f",
);
