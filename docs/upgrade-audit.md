# Aurum Bespoke — 2026 upgrade audit, change record and evidence

Branch: `upgrade/aurum-2026` (created from `main` at `0b3c735`).
Recovery points: `backup/original-main-0b3c735`, `backup/live-equivalent-78945f7`, tag `original-main-0b3c735`,
and `/home/user/backups/` (git bundle of all refs, source archive, starter-workspace snapshot).

## 1. Source of truth

| Source | What was found | Decision |
| --- | --- | --- |
| Live `aurumbespoke.com` | Served content matching commits up to `78945f7`. Contains "Around-one-week turnaround", "Half & full-canvas build", "Bangalore" copy, `ClothingStore` schema with opening hours. | Treated as the baseline that must be corrected, not as the foundation. |
| GitHub `AB0-loop/AB` `main` | Single branch, 15 commits. The Next.js app lives in `website/`. `0b3c735` removed the one-week claim and most "Bangalore" copy but kept half-canvas wording. | Foundation. Chosen because it is the most recent, already carries the cleaned brand copy, and holds the full Cloudflare Worker, static export and API code. |
| Local workspace `/app` | Only the platform's starter template ("Arena Next.js PostgreSQL Starter"). No Aurum code and no candidate work. | Replaced by the repository. The starter is preserved in the backup tarball. |

No other branches, tags or stashes exist on the remote. The repository is public, so the GitHub commit is verifiable.
The workspace was flattened: `website/*` moved to the repository root (commit `61934e6`), because the platform builds from the root.

## 2. Original URL inventory (16 indexable URLs, from the live sitemap)

| # | URL | Status | Canonical | Change | Reason |
| --- | --- | --- | --- | --- | --- |
| 1 | `/` | 200 | `https://aurumbespoke.com/` | Content | Women's band, approved starting prices, corrected claims. |
| 2 | `/about/` | 200 | self | None | Retained. |
| 3 | `/contact/` | 200 | self | Hours wording | "Hours" changed to "Appointments: by arrangement". |
| 4 | `/booking/` | 200 | self | Form rebuilt | Honest save status, consent, draft retention. |
| 5 | `/privacy/` | 200 | self | None | Retained. |
| 6 | `/services/bespoke-suits-bangalore/` | 200 | `…/services/bespoke-suits-bangalore/` (trailing slash) | Canonical, price, timeline, canvas wording | Canonical previously lacked the slash, and the host returns a 307 for that form. |
| 7 | `/services/made-to-measure-bangalore/` | 200 | trailing slash | Canonical, price, timeline | As above. |
| 8 | `/services/wedding-suits-bangalore/` | 200 | trailing slash | Canonical, price, timeline | As above. |
| 9 | `/services/corporate-wardrobe-bangalore/` | 200 | trailing slash | Canonical, timeline | As above. No public price (none approved). |
| 10 | `/locations/koramangala/` | 200 | self | Schema | `ClothingStore` and opening hours removed; no street address. |
| 11 | `/locations/indiranagar/` | 200 | self | Schema | As above. |
| 12 | `/locations/whitefield/` | 200 | self | Schema | As above. |
| 13 | `/journal/bespoke-suit-cost-bangalore/` | 200 | self | Answer | "No published price" replaced with the approved starting price and the quotation rule. |
| 14 | `/journal/bespoke-vs-made-to-measure/` | 200 | self | None | Retained. |
| 15 | `/journal/best-suit-fabrics-bangalore-weather/` | 200 | self | None | Retained. |
| 16 | `/journal/wedding-suit-guide-indian-grooms/` | 200 | self | None | Retained. |
| New | `/services/womens-bespoke-formal-wear-bangalore/` | 200 | trailing slash | Added | Women's Bespoke Formal Wear service (see §5). Not an original URL. |

Slugs keep the "bangalore" term to protect existing search equity. Body copy uses "Bengaluru".

Legacy URLs (Worker in production, `next.config.ts` in the Node preview), all 301/308 in one hop:
`/collections` → `/services/bespoke-suits-bangalore/`, `/portfolio` and `/gallery` → `/#portfolio`, `/process` → `/about/`,
`/faq` → `/contact/`, `/book` → `/booking/`, `/index.html` → `/`. Known preview-only difference: a trailing-slash legacy URL
(for example `/collections/`) takes two hops in the Node preview because of Next's slash normalisation. The production Worker is single-hop.

`robots.txt` and `sitemap.xml`: sitemap now lists 17 URLs (the 16 originals plus the women's service). Preview robots disallow all.
`/thank-you/` and `/api/` remain disallowed. Production robots are unchanged.

**Search Console data was not supplied.** The two crawled-but-not-indexed URLs, the two 404s, the nine redirect URLs,
sitemap processing status and Google-selected canonicals are **unavailable**. I did not guess them.

## 3. Prices, timelines and approvals

Approval basis: the approved starting-price baseline supplied in the brief. No newer approved price list exists in the repository or the materials I received.

| Garment | Published line | Source |
| --- | --- | --- |
| Bespoke business suit | Bespoke commissions from ₹15,000 | Approved baseline |
| Tuxedo | Tuxedo commissions from ₹13,500 | Approved baseline |
| Classic sherwani | Classic sherwanis from ₹13,500 | Approved baseline |
| Shirt | Shirts from ₹1,200 | Approved baseline |
| Kurta | Kurtas from ₹1,500 | Approved baseline |
| Women's garments, Kaketsugi, fabric upgrades, corporate programmes | No price. "Quoted individually after consultation" | Not approved, so not invented. |

Timelines (typical, estimates, not guarantees): standard suit 15 days; full-canvas suit 30 days; tuxedo 15; sherwani 15; shirt 10; wedding group orders 30.
Final quotation statement: "Final quotation follows your consultation and garment specification, including cloth, construction, detailing and handwork."
Customer-supplied cloth wording is preserved (assessment, acceptance depends on assessment, disclosure of defects, shrinkage and colour variation).

**Requires business confirmation (not published):**
1. Whether "from" prices should apply to a particular fabric tier or only as a general starting point.
2. Exact trigger for the timeline clock (confirmed measurements, cloth selection, or first fitting).
3. Women's price list, women's timelines, and any women's construction options.
4. Corporate programme minimums and pricing.
5. Whether full-canvas carries a published premium. None is shown.
6. Mill origins ("Italian, English and Indian mills") appear on the site. They are **unverified** and retained pending confirmation.

Pricing audit: all price and timeline strings in the repository were checked. Sources aligned: `src/site/lib/commercial.ts` (single source), collection cards, service pages, FAQ, FAQ JSON-LD, journal article, `llms.txt`, `llms-full.txt`, `brand.json`, and the service `Offer` schema.

## 4. Women's Bespoke Formal Wear

Published: a service page, a dedicated section on the homepage, a navigation route, a booking pre-selection ("Women's Formal Wear"), sitemap and footer entries.
Categories: women's bespoke suits, tailored blazers and jackets, tailored trousers, formal separates, corporate and professional wear, occasion-specific ensembles, coordinated ensembles.

**Capability status: unverified.** The brief asks that categories be confirmed before publication. The page states that the scope is confirmed at consultation for each garment. The business must confirm which categories are in production before launch. No price or timeline is shown.

## 5. Kaketsugi — investigated, not published

Findings (web research, 2022–2024 sources): kaketsugi is a hand-reweaving technique in which threads are separated from a hidden piece of the same cloth (for example a seam allowance) and woven over damage from several directions, then pressed. Results depend on fabric, damage size and skill, and larger holes take longer. Skilled practitioners are rare. Published prices in the sources are for a specialist Japanese studio, not for Aurum.

Capability gap: Aurum has **no evidence** of in-house kaketsugi skill, no specialist partner, no repair-assessment process, and no price or turnaround approved. Requirements to make it a real service: a verified practitioner or in-house trained tailor; a documented assessment process (photos, fabric identification, damage size); written limitations (not every fabric or damage type can be reweaved invisibly, and no guarantee of invisibility); approved pricing and turnaround; and a customer submission route. Until then the service is **not advertised**.

## 6. Google reviews and testimonials

- No verified Aurum Bespoke Google reviews could be retrieved. Web search returned only unrelated businesses named "Aurum" (a gym and a brewery). The Google Business Profile share link resolves to a Google challenge page and cannot be read.
- No testimonials are displayed. The site contains no review or rating claims, and no `AggregateRating` markup.
- **Daily refresh: not implemented.** It needs Google Business Profile API access (an approved project, OAuth consent from the profile owner, and the profile account ID). None is available in this environment. Without it, the honest state is "no review feed" rather than a stale or simulated one.
- Next step for the business: confirm the GBP owner account, approve API access, then implement a server-side sync (cron or Worker schedule) that stores review text, author display name, date, and `reviewer` link, with a visible "last synced" timestamp and no fallback fabrication.

## 7. Image inventory

| Location | Image | Source | Rights | Status |
| --- | --- | --- | --- | --- |
| Women's service and homepage band | `public/images/womens-bespoke-formal-wear.jpg` (Pexels 16934421, "Luna Joie") | Pexels, fetched via the platform media search | Pexels License (free commercial use, no attribution required; credit given in this record) | **Added.** Illustrative stock, labelled as not an Aurum commission. Alt and caption say so. |
| Social/OG card | `public/brand/og-image.jpg` (1200×630, generated by `scripts/make-og.mjs`) | Generated from the committed brand mark | Owned | **Fixed.** The live site returned 404 for this file. |
| Homepage hero (LCP) | Pexels video frame 4622445 (still) | Pexels | Pexels License | **Retained, not visually verified.** Relevance to tailoring could not be checked in this environment. Replace after review. |
| Collections (8 cards) | Pexels 37148298, 35043829, 34946643, 36248984, 37825460, 25786314, 10141180 | Pexels | Pexels License | **Retained.** Labelled "illustrative style reference". Not individually verified. |
| Style references (12 items, 3 featured) | Pexels 35462550, 15352659, 10141160, 10141164, 15352634, 16388958, 19287301, 7554984, 15352638, 36862009, 18166785, 35542189 | Pexels | Pexels License | **Retained.** Labelled "style reference", not Aurum work. |
| About page portrait | Pexels 15352659 | Pexels | Pexels License | **Retained.** Not individually verified. |

Pinterest: **not used.** No Pinterest API or search access was available, and Pinterest pins cannot be used without locating the original licensed source. The platform's licensed media search was used as the discovery route instead. The gap is recorded here rather than hidden.

Men's-page replacement set (tuxedo, sherwani, shirt, kurta, tailor-at-work) is **not complete**. The women's set has one image.

## 8. Enquiry pipeline — what changed and why

Previous defect (confirmed in code): the booking form showed "Request received" or "Opening WhatsApp" regardless of storage, and the Worker returned 201 for every valid submission even when nothing was stored (no webhook configured). A success message could appear without a stored or delivered enquiry.

Now:
- `src/site/lib/enquiry.ts` is the single validation and normalisation rule set used by the form, the Node route and the Worker. Phone numbers are normalised to `+<country><number>` (10-digit numbers get +91). Consent is required.
- `POST /api/bookings` (Node/PostgreSQL) returns `stored:true` only after the row commits. A validation error, honeypot, rate limit or DB failure returns `stored:false`.
- Rate limit: atomic fixed window in PostgreSQL (`booking_rate_limits`), 5 requests per client per 10 minutes. Fails open if the counter itself fails, so a genuine enquiry is not lost.
- Worker `POST /api/bookings`: forwards to `BOOKING_WEBHOOK_URL` (a Worker secret). Without the secret it returns 503 with `stored:false`. **Production action required:** set `BOOKING_WEBHOOK_URL` before launch, or WhatsApp enquiries from the static site are recorded only in WhatsApp.
- WhatsApp: the window opens synchronously. The success copy says "Your enquiry is saved" only when storage is confirmed. Otherwise: "WhatsApp has opened … we could not record this enquiry". A blocked pop-up is reported.
- Email (Web3Forms): success only when the provider returns `success: true`. Failure leaves the form intact.
- Form state survives navigation to the Privacy Policy (sessionStorage draft; consent is never restored).
- Escape closes the mobile menu and returns focus to its toggle.

## 9. Preview and production protection

- `SITE_ENV=preview` (set in the local `.env`, untracked): `noindex` meta, `X-Robots-Tag`, and robots disallow-all.
- `wrangler.jsonc` adds an `env.preview` (`aurum-bespoke-preview`, no custom domains). Production configuration is unchanged. Run `wrangler deploy --env preview` for a separate preview Worker.
- `scripts/launch.mjs` (from the original repo) **changes production DNS and attaches the production domain**. It was not run. Do not run it without explicit approval.
- Platform preview URL: `https://3000-iok8n5v5vozhsmfjzas6t.e2b.app` (sandbox traffic token required, so it returns 403 without the platform token).

## 10. Test evidence (this environment)

Locally tested against the production build (`next build` and the platform preview on port 3000):
- `next typegen`, `tsc --noEmit`, `next build`: all pass.
- `POST /api/bookings`: valid → 201 `stored:true`; missing consent → 422; invalid phone → 422; honeypot → 201 `stored:false` (no row); malformed JSON → 400; sixth request in a window → 429. Five rows were stored and then deleted from the preview database. No test rows were sent to the business inbox.
- Phone normalisation verified (`81238 94565` → `+918123894565`; `9812345678` → `+919812345678`).
- Preview: `robots.txt` disallow-all; `<meta name="robots" content="noindex, nofollow">`.
- Canonical and sitemap: women's service canonical has the trailing slash; sitemap lists 17 URLs.
- Rendered HTML: no "one week", "half-canvas", "decades", "ClothingStore", or opening-hours markup remains on the homepage or location pages. Approved prices appear on cards and service pages.
- `/brand/og-image.jpg` returns 200. `/images/womens-bespoke-formal-wear.jpg` returns 200.

**Not tested:** real-device mobile layout at 320–430px; browser interaction (Escape, focus, keyboard flow, form state across Privacy); Lighthouse and Core Web Vitals; WCAG contrast measurement; the Cloudflare Worker (no `wrangler dev` or deploy in this environment); live Web3Forms delivery (intentionally not sent); WhatsApp hand-off in a real browser; Google Search Console and Bing Webmaster data; the sitemap as Google processes it; dependency audit beyond the npm summary (1 moderate advisory reported by `npm audit --omit=dev`, not yet triaged).

## 11. Remaining issues (not resolved in this pass)

P0 before any production release:
- Set `BOOKING_WEBHOOK_URL` on the production Worker, or the static site cannot store WhatsApp enquiries.
- Business confirmation of the women's categories and the timeline trigger (see §3 and §4).

P1:
- Men's collection, hero and style-reference images are Pexels stock, not visually verified, and the men's replacement set is incomplete (see §7).
- Google reviews: no verified feed; daily refresh blocked (see §6).
- Search Console data unavailable; URL-level indexing and redirect findings cannot be stated.
- Mill-origin claims ("Italian, English and Indian mills") unverified.
- Real-device and Lighthouse testing outstanding.

Resolved late in the pass:
- Fonts: the build previously fetched Cormorant Garamond, Jost and Cinzel from Google at build time. The platform build could not reach the font host and failed. The three families are now self-hosted as latin WOFF2 variable fonts in `src/app/fonts/`, declared with weight ranges. The generated HTML makes no Google Fonts requests.

Open technical debt:
- ESLint reports one error: `react-hooks` "setState synchronously within an effect" in `Booking.tsx` (draft restore on mount). It does not affect the build or type safety. Fix by moving the draft read into a lazy initialiser or a `useSyncExternalStore` source.
- `tsconfig.tsbuildinfo` is tracked in the repository (it was tracked upstream). Remove it from the index and add it to `.gitignore`.
- Seven advisory `<img>` warnings remain on existing pages (`next/image` migration).

P2:
- `drizzle.config.json` still contains a local development database URL (not a secret for production, but should move to `.env`).
- `package.json` scripts (for example a `deploy:preview` script) could not be added because direct edits to `package.json` are not permitted here. Use `npx wrangler deploy --env preview`.
- Journal articles other than the cost article were not re-read line by line.
- Booking's `"Hours"` copy elsewhere in the repo should be reviewed for consistency with appointment-only operation.
- Location pages: body copy was not rewritten; the business should confirm whether the three localities need separate pages at all.
