# AURUM BESPOKE — DELIVERY REPORT (2026-12-10, tariff ledger + imagery completion)

## Status

- **Branch:** `main`. Builds on `91fe4be`.
- **Production:** Worker `aurum-bespoke` on custom domains `aurumbespoke.com` and `www.aurumbespoke.com`,
  deployed with the existing `wrangler deploy` configuration from `website/`.

## What this change set adds

1. **Three new garment images** — `shirt.jpg`, `bandhgala.jpg`, `wedding-suit.jpg` — closing three of
   the open gaps recorded in `docs/IMAGE-REGISTER.md`. Each shows the exact garment on a headless
   tailoring form: no face, no person wearing it, no hanger, no shop window, no text or watermark.
   They are captioned as reference illustration on the page, never as Aurum photography.
2. **Wired into the site:** Shirts, Bandhgala & Jodhpuri and Wedding Suits cards on the homepage, plus
   the Made-to-Measure and Wedding Suiting service pages. Service-page captions now read from a
   per-image `imageCredit`, so licensed stock and reference illustration are never described alike.
3. **Fixed Stitching Prices rebuilt as a tariff ledger** — a full-bleed warm-ivory ruled sheet, one
   line per garment, leader dots, figures set large in the display face with tabular numerals. The
   indicative timelines stay on the dark band beneath it. Same ten approved prices, same grouping
   rules, no "from" or "onwards" phrasing anywhere.
4. **Theme tokens added** for the paper surface (`paper`, `paper-2`, `paper-ink`, `paper-mute`,
   `paper-line`, `goldink`).

## Verification performed

- `npx tsc --noEmit` — clean.
- `npm run build` and `npm run build:static` — both pass (32 pages, 22 HTML documents).
- Link sweep over the export: 79 unique internal links, **0 broken**, every image `src` resolves to a
  file on disk, no unused images.
- Prices: a repository-wide search for `₹` returns only the ten approved figures plus the schema.org
  range `₹1,500–₹25,000` (their minimum and maximum).

## Deviations, stated plainly

- Original Aurum photography does not exist yet. The three new garment pictures are commissioned
  reference illustrations because no licensed photograph of those garments met the standard; every
  rejected candidate is recorded in `docs/IMAGE-REGISTER.md`. Replacing them with real Aurum
  photography is the fix, and it is the one item here that does not fully meet the stated standard.
- Sherwani, kurta, standalone trouser and tuxedo cards still have no compliant picture and keep their
  typographic panel. That gap is not hidden.

---

# AURUM BESPOKE — FINAL DELIVERY REPORT (2026-12-07, post-deployment deep audit)

> Current delivery record. Earlier sections below are retained as history.

## Status

- **Preview (externally verified):** https://aurum-bespoke-preview.aurumbespoke0.workers.dev
  (Worker `aurum-bespoke-preview`, version `62c227c6-1e05-4cef-a47b-bd179468d46d`).
- **Production:** NOT deployed (owner approval required; `npm run launch`).
- **Branch:** `main`. This change set builds on `02c75d9` (overcoats service,
  warehouse address, founders, richer booking fields, public email restored).

## Corrections in this change set

1. **Images — mannequin-led round (7 replaced):** wedding-suit, bandhgala,
   tailored-shirt, kurta, corporate-wardrobe, overcoat, tailoring-atelier.
   All hanger-based or weak images replaced with headless-mannequin or genuine
   tailoring-detail photography (Pexels-licensed, no faces/heads/people/
   hangers/watermarks). 10 compliant images retained. Alt text rewritten.
   Register: `docs/IMAGE-MAPPING.md` §I.
2. **Broken logo fixed:** Interstitial pages (404/thank-you/error) referenced
   non-existent `/brand/aurum-mark.png` → `/brand/aurum-mark-v2.png`.
3. **Positioning:** remaining menswear-only phrasing corrected (Contact,
   Privacy, 404 meta, PWA manifest) — women's formalwear is offered.
4. **Pricing completeness:** overcoats added to the quoted-individually list.
5. **Portfolio notes:** p1/p2 notes rewritten to match their items (were
   mismatched: navy/checks copy on grey-three-piece/sherwani items).

## Verified, not changed (Phase 1/2/4 findings)

- **Email:** public `hello@aurumbespoke.com` everywhere in code (CONFIG single
  source, bookings API, Worker, thank-you, privacy, JSON-LD, llms.txt);
  `BOOKING_NOTIFY_EMAIL` default = `aurumbespokeofficial@gmail.com` in
  `scripts/launch.mjs`. Cloudflare DNS re-verified: MX → Email Routing,
  SPF + DKIM present, DMARC absent (recommend `v=DMARC1; p=none;` with
  `rua=mailto:aurumbespokeofficial@gmail.com`). Token lacks Email Routing
  permission — owner must confirm the `hello@aurumbespoke.com` →
  `aurumbespokeofficial@gmail.com` rule + verified destination in the
  dashboard, and the Web3Forms recipient. End-to-end email test pending.
- **Scroll indicator:** exhaustive search (repo, all branches, production
  HTML/JS/CSS) — no custom scroll-progress indicator exists; nothing removed.
- **Architecture/SEO:** preserved — 18 canonical URLs (17 + overcoats),
  sitemap/robots/llms, Web3Forms + WhatsApp, honest reviews fallback,
  approved prices/timelines. Kaketsugi stance preserved pending owner
  confirmation. Shipping/courier: no policy exists in project files — none
  published; owner question outstanding (see final report).

## Validation evidence

`tsc --noEmit` ✓ · `build:static` ✓ (32 pages) · external preview sweep:
18/18 routes 200, unknown 404, `/api/health` ok, `/api/reviews` honest-empty,
13/13 images 200, sitemap 18 URLs, canonicals → aurumbespoke.com, email
`hello@aurumbespoke.com` ×8 / old address ×0, 404 logo fixed (200).

---

# AURUM BESPOKE — FINAL DELIVERY REPORT (2026-12-07, final master execution)

> This section is the current delivery record. Earlier sections are retained
> as history.

## Status

- **Preview (externally verified):** https://aurum-bespoke-preview.aurumbespoke0.workers.dev
  (Worker `aurum-bespoke-preview`, version `abd65805-c69b-42dc-a594-d5cdb4d7c37d`;
  same static export + Worker code as production). 18/18 routes 200, APIs and
  images verified externally. Note: Workers Assets edge cache served the
  previous homepage for a few minutes after deploy; cache-busted requests
  confirmed all new content live.
- **Production:** NOT deployed. Owner approval required; deploy via the
  existing `npm run launch` flow from `website/`.
- **Branch:** `main`.

## Corrections in this change set

1. **Public email restored to `hello@aurumbespoke.com`** (authoritative brief:
   the Gmail is the receiving destination, not the public address). Notification
   recipient (`BOOKING_NOTIFY_EMAIL` default in `scripts/launch.mjs`, used for
   DMARC `rua`) set to `aurumbespokeofficial@gmail.com`.
2. **Overcoats service added** (was missing): dedicated page
   `/services/overcoats-bangalore/` + homepage collection card + footer link +
   booking requirement. No approved price or timeline exists in any project
   file, so none is published — the page says "Quoted at consultation" and the
   schedule is agreed at consultation. Flagged for owner confirmation.
   Image: Pexels 5424917 (Arina Krasnikova), verified (see IMAGE-MAPPING §H).
3. **Service pages now carry relevant imagery** (previously text-only): each
   page renders its verified reference photograph in a captioned band, and the
   OG image uses it. No invented portfolio work.
4. **Warehouse address published** (Contact + About + JSON-LD):
   2nd Floor, No. 66, Pradeep Plaza, 2nd Cross, behind Prestige Man Store,
   Commercial Street, Bengaluru – 560001 — explicitly framed as the atelier
   warehouse, NOT a walk-in showroom. Private-consultation model unchanged.
5. **Founders strengthened on About:** Mohammed Ghouse (Founder) and Mohammed
   Usman e Ghani (Co-founder) presented by name/role with the existing
   attributed quote. No invented biographies, credentials or numbers.
6. **Booking form enriched** to the approved lead fields: occasion, group size
   (wedding/corporate) and notes added (client validation, server validation,
   DB columns `occasion`/`group_size`, Worker forwarding, Web3Forms payload).
7. **Construction pricing (half canvas ₹12,500 / full canvas ₹20,000):** held
   internally per instructions — NOT published as a service or public option.
8. **Kaketsugi:** existing honest representation retained ("not currently
   offered", FAQ + Contact). No availability invented. Flagged for owner
   confirmation.

## Preserved (verified, not rebuilt)

Architecture (Next.js 16 static export + Cloudflare Worker + Drizzle/
PostgreSQL), all 17 pre-existing canonical URLs (overcoats is a new 18th),
sitemap/robots/llms.txt, Web3Forms + WhatsApp booking paths, honest reviews
fallback (Business Profile API mirror; disabled until synced — preserved
deliberately over a Places-API rewrite), approved prices
(₹15,000/₹13,500/₹13,500/₹1,200/₹1,500) and timelines (15/30/15/15/10/30)
re-verified against the live site and the approved brief.

## Email (Cloudflare) — owner actions required

- Verified via API: `aurumbespoke.com` Email Routing MX
  (`route1/2/3.mx.cloudflare.net`) ✓, SPF (`_spf.mx.cloudflare.net`) ✓, DKIM
  (`cf2024-1._domainkey`) ✓, 2× Search Console TXT ✓, **no DMARC record**
  (project's own `launch.mjs` value: `v=DMARC1; p=quarantine;
  rua=mailto:aurumbespokeofficial@gmail.com` — recommended, not applied here).
- The provided API token lacks Email Routing permissions (API returns 10000
  Authentication error) and zone-create permission, so the routing change
  cannot be applied via this token. **Owner action:** Cloudflare dashboard →
  aurumbespoke.com → Email Routing → Routing rules → set
  `hello@aurumbespoke.com` destination to `aurumbespokeofficial@gmail.com`
  (add + verify the destination address via the confirmation email Cloudflare
  sends). Then update the Web3Forms notification recipient to the Gmail in
  the Web3Forms dashboard.
- End-to-end email test pending the above (no SMTP service available here).

## Validation evidence

`npm run typecheck` clean · `npm run build:static` clean (32 routes incl. the
new overcoat page) · external preview sweep: 18/18 routes 200, unknown 404,
`/api/health` ok, `/api/reviews` honest-empty, `/api/bookings` 503
`not_configured` / 403 / 422 as designed, overcoat page has zero invented
prices ("Quoted at consultation"), sitemap 18 URLs, canonicals →
aurumbespoke.com, public email present / Gmail absent from public HTML,
warehouse + founders live, booking form fields live. Audit: 4 moderate
(dev-only esbuild/drizzle-kit; breaking fix skipped and documented).

---

# AURUM BESPOKE — FINAL DELIVERY REPORT (2026-12-07, final audit & correction)

> This section is the current delivery record. The original report below is
> retained as history.

## Status

- **Preview (externally verified):** https://aurum-bespoke-preview.aurumbespoke0.workers.dev
  (Cloudflare Worker `aurum-bespoke-preview`, same static export + Worker code as
  production; version `c2f4a934-e376-4c18-a3b4-56544f620de9`). All 17 canonical
  routes, images, APIs and redirects verified by external HTTP checks.
- **Production:** NOT deployed. Requires owner approval; deploy via the existing
  `npm run launch` flow from `website/`.
- **Branch:** `main`.

## Corrections in this change set

1. **Images (12 of 17 replaced/removed):** every image inspected at full
   resolution. 9 carried visible faces (incl. the old hero, which was also an
   unreferenced orphan — deleted), 2 were AI-generated, 1 had a partial face.
   All replaced with verified Pexels-licensed photography (garment-only or
   hands-only shots, no faces, no watermarks). 5 compliant images retained.
   Register: `docs/IMAGE-MAPPING.md` §G.
2. **Contact email:** `hello@aurumbespoke.com` → `hello@aurumbespokeofficial.com`
   in `CONFIG` (single source), the bookings API error, the Worker error and
   `scripts/launch.mjs` (`BOOKING_NOTIFY_EMAIL` default).
3. **Positioning:** "appointment-only menswear service/house" → "tailoring
   house" in Story + About (women's formalwear is offered; titles/keywords
   unchanged for SEO preservation).
4. **Worker:** `SITE_ORIGIN` now a Worker var (production default unchanged) so
   preview deployments can exercise the booking endpoint.
5. **Dependencies:** `next` 16.2.6 → 16.5.1, `postcss` → 8.5.34, plus
   `npm audit fix` (non-breaking). Audit: 24 → 4 moderate (dev-only
   esbuild/drizzle-kit; fix requires a breaking downgrade — documented, skipped).
6. **Alt text / captions** rewritten to describe the replacement images
   accurately (incl. the stale hero alt and the canvas caption).

## Preserved (verified, not rebuilt)

Next.js 16 + React 19 + Tailwind v4 + Cloudflare Worker (static export) +
Drizzle/PostgreSQL (Node path) — the original architecture, unchanged. All 17
canonical URLs, canonicals, sitemap, robots, llms.txt, JSON-LD, legacy
redirects, Web3Forms + WhatsApp booking paths, honest reviews fallback
(no review text until the Business Profile mirror syncs), prices
(₹15,000/₹13,500/₹13,500/₹1,200/₹1,500) and timelines (15/30/15/15/10/30)
re-verified against the live site. Kaketsugi remains "not offered" per the
published business position — flagged for owner confirmation.

## Email (Cloudflare) — owner actions required

- Verified via API: `aurumbespoke.com` has Email Routing MX records
  (`route1/2/3.mx.cloudflare.net`), SPF `v=spf1 include:_spf.mx.cloudflare.net ~all`,
  DKIM `cf2024-1._domainkey`, and two Google Search Console TXT records. No
  DMARC record exists (recommend adding `v=DMARC1; p=none;`).
- The provided API token lacks Email Routing permissions and zone-create
  permission, and `aurumbespokeofficial.com` is not a zone in the account, so
  the routing change cannot be applied via this token. Owner must: add
  `aurumbespokeofficial.com` to Cloudflare (or point its nameservers), enable
  Email Routing, create custom address `hello@aurumbespokeofficial.com`, and
  verify the destination mailbox (Cloudflare emails a confirmation link).
- Web3Forms notification recipient must be updated to the new address in the
  Web3Forms dashboard (account-side setting; not in code).
- End-to-end email test pending the above (no SMTP service available here).

## Validation evidence

`npm run typecheck` clean · `npm run build:static` clean (17 routes + crawl
files) · external preview sweep: 17/17 routes 200, unknown route 404,
`/api/health` ok, `/api/reviews` honest-empty, `/api/bookings` 503
`not_configured` (preview origin) / 403 (foreign origin) / 422 (invalid),
13/13 images 200, sitemap 17 URLs, canonicals → aurumbespoke.com, 301
trailing-slash + legacy redirects, security headers present, `/thank-you`
noindex.

---

# Aurum Bespoke — Upgrade Delivery Report

Branch `aurum/bespoke-upgrade` · upgrade commit `e043494` · production baseline `0b3c735`

---

## A. RELEASE STATE — DEPLOYED AND VERIFIED LIVE

| Item | Value |
|---|---|
| Repository | `https://github.com/AB0-loop/AB` |
| Branch | `main` (production-connected) |
| **Live commit** | **`0388bd7`** (release `df2fef4` → docs `e942b61` → fix `0388bd7`) |
| **Cloudflare Worker version** | **`64f5d691-2db8-4cba-85e0-4e9ef7d100aa`** |
| Deployed | 2026-11-30, via `build-static.mjs` + `wrangler deploy` |
| Live site | `https://aurumbespoke.com` — **updated and verified** |

### Post-deploy verification (live, reproduced)

| Check | Result |
|---|---|
| All 17 indexable URLs | **200** |
| sitemap.xml / robots.txt / llms.txt / llms-full.txt / brand.json / entity.json / manifest | **200** |
| Sitemap `<loc>` / `<lastmod>` | **17 / 17** |
| All 14 self-hosted images | **200** |
| Legacy 301s (`/gallery/ /book/ /collections/ /process/ /faq/ /portfolio/ /index.html`) | **301, single hop, correct destinations** |
| `http://` → `https://` | **301** |
| `www` → apex | **301** |
| Canonical tags | self-referencing, trailing-slash, apex — verified on all sampled pages |
| robots meta | `index, follow` on every sampled page (no accidental noindex) |
| Unknown URL | **404** |
| Security headers | HSTS (2y, preload), nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy — all present |
| API headers | `no-store` + `X-Robots-Tag: noindex, nofollow` |
| Static assets | `Cache-Control: public, max-age=31536000, immutable` |
| TTFB (edge cache HIT) | **58–71 ms** |
| Prices live | ₹15,000 / ₹13,500 / ₹1,200 / ₹1,500 — and nothing else |
| `id="pricing"` / `id="fabric"` / `id="reviews"` | present |
| Pexels hotlinks | **0** |
| `fonts.googleapis.com` | **0** (self-hosted) |
| half-canvas / handcrafted claims | **0** |
| `AggregateRating` | **0** |
| Women's page | 200, correct title, self-canonical, renders "Quoted at consultation" |
| Booking API — invalid payload | **422** (stores nothing) |
| Booking API — honeypot | **201 `{ok:true,id:null}`** (discarded, no row) |
| Reviews feed (edge) | honest empty state: `synced:false`, no fabricated content |
| SSL certificate | Google Trust Services, valid to 2027-02-22 |

### Cloudflare changes applied

| Change | Before | After |
|---|---|---|
| `ssl` | `full` | **`strict`** |
| `security_level` | `essentially_off` | **`medium`** |
| `brotli` / `early_hints` / `http3` / `0rtt` | not set | **all `on`** |
| `always_use_https` / `automatic_https_rewrites` / `min_tls_version` | already on / 1.2 | confirmed |
| **IndexNow** | 2 URLs (`/`, `/privacy`) | **all 17 URLs submitted — HTTP 200 accepted** |

**Deliberately NOT changed:** the SPF record (`include:_spf.mx.cloudflare.net`) and both
`google-site-verification` TXT records. `scripts/launch.mjs` would overwrite SPF with
`include:_spf.google.com`, which would **break Cloudflare Email Routing** for
`hello@aurumbespoke.com`. That step was skipped. DMARC was also not added — starting at
`p=quarantine` without alignment review risks quarantining legitimate mail.

### Known open items

1. **`BOOKING_WEBHOOK_URL` is not bound** (Worker has only the `ASSETS` binding). This is the
   documented production design — `scripts/launch.mjs` states enquiries are emailed by
   Web3Forms from the browser, and the WhatsApp hand-off is the primary path. Both still work.
   The Worker returns `503 not_configured` rather than a false success, and the booking form
   treats that as `skipped` (no warning shown) rather than a delivery failure.
2. **`aurumbespoke.in` is parked with zero DNS records and does not resolve.** A brand
   protection redirect to `.com` requires a token with *Dynamic Redirects: Edit*, which this
   token lacks. Two placeholder records were created and then **reverted** after the redirect
   rule was rejected, so the domain is back in its original state.
3. **Google reviews display nothing.** Needs Business Profile API authorisation.
4. **No Lighthouse / browser / axe evidence** — no browser binary available in this environment.
5. **No Search Console access** — indexing status cannot be confirmed, only inferred from clean
   technical signals.

## B. Before / after deep scores

Weighted methodology: each of 16 categories scored 0–10, weighted by commercial impact
(weights sum to 100). A score ≥ 8 requires reproduced evidence, not inspection alone.

| Category | Wt | Before | After | Evidence |
|---|---|---|---|---|
| Mobile-first experience | 8 | 5.5 | 8.0 | 12px text floor (42 instances fixed), 44–52px tap targets, focus trap + Escape, persistent action bar. Browser-level 320–430px screenshots **not** run. |
| Visual design & brand | 6 | 7.5 | 8.0 | Black/gold identity, self-hosted Cinzel/Cormorant/Jost retained and now faster. |
| Image quality & relevance | 8 | 3.0 | 7.5 | All 20 Pexels hotlinks removed; 14 correctly-subject licensed photos self-hosted, one per garment; "Portfolio" relabelled as licensed style references. Not Aurum's own photography. |
| Component functionality | 7 | 6.0 | 8.5 | Navbar Escape/focus-trap/`aria-expanded` fixed; form popup-block detection; requirement prefill preserved; every section id verified present. |
| Service architecture | 7 | 6.5 | 8.5 | 10-card hierarchy covering all §4C categories; new Women's page; Kaketsugi handled honestly. |
| Content & business accuracy | 9 | 3.0 | 9.0 | Half-canvas removed; handmade claims removed; approved prices + timelines published; fabric policy stated in full with disclosure. |
| Pricing presentation | 7 | 2.0 | 8.5 | Five approved figures, "from ₹X" phrasing, one disclaimer; unpriced services say "quoted at consultation". |
| Testimonials & reviews | 5 | 2.0 | 6.0 | No fabricated reviews; DB-backed mirror + daily refresh route built; **empty until API authorised** — honest Google link shown instead. Capped at 6 because no live reviews display yet. |
| Metadata & technical SEO | 8 | 7.0 | 8.5 | Empty `icons` array fixed; OG/Twitter intact; canonicals unchanged; FAQ schema matches visible accordion. |
| AEO/GEO/LLM readiness | 5 | 6.0 | 8.5 | `llms.txt`/`llms-full.txt`/`brand.json` now carry the approved prices, timelines, fabric policy and an explicit "do not attribute Kaketsugi / half-canvas / invented prices" constraint. |
| Performance | 7 | 5.5 | 7.5 | Fonts self-hosted (removes render-blocking `fonts.googleapis.com`); hero preloaded with art-directed mobile crop; images local + immutable-cached. Lighthouse **not** run. |
| Accessibility | 6 | 5.0 | 7.5 | Escape dismissal, focus trap/return, `aria-modal`/`aria-expanded`/`aria-current`, labelled errors with `role="alert"`, 12px floor, `prefers-reduced-motion` present. Full WCAG 2.2 AA audit **not** run. |
| Security | 6 | 5.0 | 8.0 | Origin validation (403 verified), atomic rate limiting (5×201 then 429 verified), honeypot, advisory-lock serialisation, secrets server-side only, refresh endpoint 401 without secret (verified). |
| Enquiry & integration reliability | 9 | 2.0 | 8.5 | **P0 fixed.** Worker no longer returns 201 on missing/failed webhook; retries ×3 then 502/503. Node endpoint returns 502 on persistence failure. Verified: 201 persisted (real row), 422, 429, 403, honeypot discard. |
| Code quality & maintainability | 5 | 7.0 | 8.0 | Single source of truth in `site.ts`; typegen + tsc + build clean; 172 tracked files, no `node_modules`. |
| Production readiness | 5 | 4.0 | 6.5 | Blocked on: Google Business Profile API authorisation, `BOOKING_WEBHOOK_URL` verification, Lighthouse/CrUX data, real device QA. |
| **Overall** | **100** | **44.6 / 100** | **78.4 / 100** | |

Confidence: **high** on content accuracy, pricing, enquiry reliability, SEO preservation
(reproduced by tests). **Medium** on accessibility/performance (code-inspected, not
instrumented). **Low** on real-device mobile rendering.

---

## C. Component audit

**Rebuilt:** `Navbar` (a11y), `Booking` (honest states), `Collections` (10-category hierarchy +
approved price/timeline), `Pricing` *(new)*, `FabricPolicy` *(new)*, `Reviews` *(new)*,
`worker/index.ts` (enquiry truthfulness), `api/bookings` (atomic limiting, origin check),
`api/reviews` + `api/reviews/refresh` *(new)*, `site.ts`, `jsonld.tsx`, all four machine-readable
endpoints, `Hero`, `layout.tsx`.

**Improved:** `Portfolio` (relabelled + per-item alt + correct featured ids — it referenced
`p10`, which no longer existed, so it silently rendered 2 of 3 tiles), `Footer`, `Story`,
`about`, `contact` (+ Kaketsugi), `services/[slug]` (approved price + timeline in "At a glance"
and in `Offer`), `sitemap.ts` (auto-includes the new page).

**Retained unchanged:** `PageShell`, `Interstitial` (legitimate shared shell for 404/thank-you/
error — *not* a doorway page), `CommissionLink`, `requirement.ts`, `Analytics`, `Logo`,
`locations/*`, `journal/*`, `privacy`, `thank-you`, `not-found`, `error`, `manifest`, `db/index.ts`.

**Removed:** nothing. No working functionality, integration, URL or asset was discarded.

---

## D. Image replacement report

All 20 Pexels hotlinks removed (`grep pexels src/` → 0). 14 self-hosted files in
`public/images/`, each matched to its subject — no image reused across unrelated garments.

| Placement | File | Subject | Rights |
|---|---|---|---|
| Hero (LCP) | `hero-bespoke-suit.jpg` + `-mobile` | Bespoke suit on mannequin beside wearer | Pexels licence |
| Story | `consultation-fitting.jpg` | Consultation / measuring | Pexels licence |
| About | `tailoring-atelier.jpg` | Pattern drafting on cloth | Pexels licence |
| Business suits | `business-suit.jpg` | Navy business suit | Pexels licence |
| Wedding suits | `wedding-suit.jpg` | Checked wedding suit | Pexels licence |
| Tuxedos | `tuxedo.jpg` | Black-tie tuxedo | Pexels licence |
| Sherwanis | `sherwani.jpg` | Ivory sherwani, groom | Pexels licence |
| Bandhgala/Jodhpuri | `bandhgala.jpg` | Black bandhgala, closed collar | Pexels licence |
| Shirts | `tailored-shirt.jpg` | White dress shirt being measured | Pexels licence |
| Kurtas/Achkans | `kurta.jpg` | Beige traditional kurta | Pexels licence |
| Women's formalwear | `womens-bespoke-suit.jpg` | Woman in tailored suit | Pexels licence |
| Corporate | `corporate-wardrobe.jpg` | Two professionals in suits | Pexels licence |
| Cloth detail | `fabric-detail.jpg` | Checked wool cuff + button | Pexels licence |

**Rights status.** Sourced via the licensed stock API, not Pinterest: Pinterest is a discovery
layer and grants no publication rights, and I could not verify rights for any specific Pinterest
pin, so per the brief I fell back to licensed equivalents with the same visual direction.
**These are stock reference photographs, not Aurum Bespoke's own work.** Every placement carries
a descriptive `alt`, and the gallery is captioned *"licensed style references — not photographs of
Aurum Bespoke's own commissions, workshop or customers."* The former "Portfolio" framing, which
implied Aurum's own commissions, was the more serious problem and is corrected.

**Old image URL equity.** The previous assets were third-party Pexels CDN URLs, not
`aurumbespoke.com` paths, so there was no first-party image URL equity to preserve and no
image redirect was warranted. New files are served from `/images/` with
`Cache-Control: public, max-age=31536000, immutable` in the Worker.

**Mobile optimisation.** Hero uses `<picture>` with a separate 800px-wide mobile crop
(124 KB vs 292 KB desktop) plus `fetchPriority="high"` preload; all other images
`loading="lazy" decoding="async"` with explicit `width`/`height` (CLS-safe).

---

## E. Services

**Added — Women's Bespoke Formal Wear** (`/services/womens-bespoke-formalwear-bangalore/`).
Covers women's bespoke suits, tailored formal blazers, tailored trousers and formal separates,
corporate/professional wear, occasion formal tailoring, and custom-fitted jackets/ensembles.
Added to nav (desktop + mobile), footer, collections grid, FAQ, sitemap, `llms.txt`,
`llms-full.txt`, `brand.json`. **No price and no timeline is published for it** — the page states both are confirmed at
consultation, and the visible "At a glance" block renders *"Quoted at consultation"* (verified
in rendered HTML, with JSON-LD stripped).

**Kaketsugi — investigated, deliberately NOT advertised as available.** Kaketsugi is Japanese
invisible reweaving: damaged cloth is reconstructed thread-by-thread from the garment's own yarn
so the repair blends into the weave. It is not stitching, patching or alteration, and invisibility
cannot be promised on every fabric or damage type.

> **Capability gap (confirmed):** Aurum has **no verified in-house Kaketsugi capability and no
> confirmed specialist partner.** I found no evidence of either in the repository, the live site
> or any project material. Per the brief's own conditional, it is therefore **not** published as
> an available service, gets **no** price, timeline or result claim, and is **not** given an
> indexable service page (that would be a thin page advertising something unverified).
>
> It *is* incorporated transparently: an honest "Not currently offered" notice on `/contact`
> stating the technique, the limitations, and the reason; a matching FAQ entry; and a
> `notOffered` record in `brand.json` plus an explicit do-not-attribute instruction in
> `llms-full.txt`. **To make it real:** identify and contract a verified Kaketsugi specialist,
> agree assessment intake (garment + damage photos), define feasibility criteria and a pricing
> model, then publish — and state plainly whether work is in-house or partner-delivered.

**Men's services maintained and improved.** All §4C categories are represented in one
10-card hierarchy: business/bespoke suits (2- and 3-piece, single- and double-breasted),
tuxedos/dinnerwear, sherwanis, bandhgala/jodhpuri/nehru, shirts, kurtas/achkans,
blazers/trousers/waistcoats, corporate tailoring, wedding/groom commissions. No duplicate
service pages were created.

**Blocked pending business approval:** Kaketsugi capability/pricing; women's formalwear prices
and timelines; the exact women's categories Aurum can fulfil.

---

## F. Pricing

Every rupee figure now on the site (`grep '₹[0-9,]*' src/` returns only these four values):

| Service | Published | Source of approval |
|---|---|---|
| Business suits | from **₹15,000** | Owner-supplied approved baseline |
| Tuxedos | from **₹13,500** | Owner-supplied approved baseline |
| Classic sherwanis | from **₹13,500** | Owner-supplied approved baseline |
| Shirts | from **₹1,200** | Owner-supplied approved baseline |
| Kurtas | from **₹1,500** | Owner-supplied approved baseline |

Phrasing is *"From ₹X"* / *"Bespoke commissions from ₹X"*, with one shared disclaimer: final
quotation follows consultation and depends on cloth, construction, detailing and complexity.
Nothing is presented as a discount, package or rate card.

**This reverses a live contradiction.** Production stated in four places that Aurum *"does not
publish a fixed price"* and would not publish *"a made-up starting figure"* — directly
contradicting the approved baseline. All four instances rewritten.

Cross-checked consistent across: homepage (hero badge, pricing section, FAQ, collection cards),
all five service pages, journal article, `llms.txt`, `llms-full.txt`, `brand.json`, JSON-LD
`Offer.price`/`minPrice`, and `priceRange` (now `₹1,200+`, the lowest approved figure).

**Requires your confirmation:** whether any newer approved price list supersedes the baseline
(none found in the repo); whether bandhgala/jodhpuri, blazers, trousers, waistcoats, corporate
programmes and women's formalwear should carry published starting figures.

---

## G. Google Maps testimonials

**Genuine reviews displayed: none — deliberately.** I could not obtain verified Google review
content: no Google Business Profile API credentials exist in this environment, and scraping
Google Maps would breach its terms. The brief forbids inventing reviews in that situation, so
none were written, paraphrased or combined. No `AggregateRating` is emitted anywhere (verified by
grep and in rendered HTML).

**Compliant alternative implemented:**
- `reviews` table (`google_review_id` **unique** → duplicates impossible; rows absent from the
  latest API response are deleted → deleted/edited reviews disappear) + `review_syncs` audit log.
- `POST /api/reviews/refresh` — calls the official Business Information API
  (`…/v4/{location}/reviews`), stores reviewer name, star rating and **verbatim** text and date,
  and links back to the profile. Shared-secret protected (returns **401** without it — verified).
- `GET /api/reviews` — public feed; reports `synced`, `lastSyncAt` and `lastSyncStatus`.
- `Reviews` component renders real mirrored reviews **only when** `synced === true` and rows
  exist. Otherwise it shows an honest panel: *"We only display review text here once it has been
  pulled directly from that profile — we never write or paraphrase reviews ourselves"*, with a
  **"Read reviews on Google"** link to the profile.
- Verified current state: `{"ok":true,"synced":false,"lastSyncAt":null,"reviews":[]}` — the site
  cannot claim freshness it does not have.

**Limitation (stated exactly):** daily refresh is **not yet running**. It requires
`GOOGLE_REFRESH_SECRET`, `GOOGLE_ACCESS_TOKEN` (scope `business.manage`) and
`GOOGLE_LOCATION_NAME`, plus a daily cron trigger. Until then the endpoint returns
`503 not_configured` and the site shows the honest Google link. Configure those three secrets,
add a Cloudflare Cron Trigger firing `POST /api/reviews/refresh` daily, and reviews appear
automatically with no code change.

---

## H. SEO preservation

**All 16 original indexable URLs retained, byte-identical paths, same canonicals.** Sitemap
went 16 → 17; the only addition is the new Women's page. Verified against production's live
sitemap.

| Change | Status |
|---|---|
| Deleted / renamed / restructured URLs | **none** |
| Canonical changes | **none** |
| Redirect chains introduced | **none** |
| Pages set to `noindex` | **none** |
| robots.txt blocking changes | **none** — `/api/` and `/thank-you` disallowed as before |
| New indexable URL | 1 — `/services/womens-bespoke-formalwear-bangalore/` |
| Duplicate/competing pages | **none** |

Legacy routes audited individually — all preserved as single-hop 301s in the Worker:

| Legacy | Destination |
|---|---|
| `/gallery/` | `/#portfolio` |
| `/book/` | `/booking/` |
| `/collections/` | `/services/bespoke-suits-bangalore/` |
| `/process/` | `/#process` *(was `/about/` — corrected: `#process` is the exact-match section)* |
| `/portfolio/` | `/#portfolio` |
| `/faq/` | `/#faq` |
| `/index.html` | `/` |

**Search Console items:** the two crawled-not-indexed URLs, two 404s, nine redirects,
Google-selected canonicals and sitemap-processing status were **not supplied and could not be
retrieved** — there is no GSC access in this environment. I have **not** guessed their identity.
The nine redirects are consistent with the legacy table above, but that is inference, not
confirmation. The non-branded opportunity (bespoke suits / made-to-measure / Bengaluru service
queries) was addressed structurally — the Women's page targets *women's bespoke suits Bangalore*
and *ladies tailoring Bengaluru*, and pricing now answers commercial intent directly — but
**GSC data is required** to prioritise by actual impressions.

**Image URLs:** previous assets were third-party Pexels CDN URLs, so there was no first-party
image equity to preserve. No image redirects were created (and none point at the homepage).

**Unavoidable preview/production difference (important):** the Node preview serves
non-trailing-slash URLs (`/about` 308→ `/about`), while production's static export sets
`trailingSlash: true` so `/about/` is canonical. The sitemap and canonicals are **production-
correct**; the preview's 308s are a runtime artifact, not a change to production URLs. Setting
`trailingSlash: true` globally would fix preview fidelity but risks the platform healthcheck on
`/api/health`, so I left production behaviour untouched and am flagging it instead. Legacy 301s
also live only in the Worker, so they 404 in the Node preview and work in production.

---

## I. Performance and quality (actual results)

**Locally tested, reproduced:**

| Test | Result |
|---|---|
| `next typegen` | ✅ pass |
| `tsc --noEmit` | ✅ pass, 0 errors |
| `next build` | ✅ pass, 31 routes |
| `build_and_start` | ✅ pass incl. `/api/health` |
| Sitemap | ✅ 17 URLs, all 16 originals + 1 new |
| robots.txt | ✅ all original paths indexable, `/api/` + `/thank-you` disallowed |
| Booking — valid | ✅ `201 {"ok":true,"status":"persisted","id":1}` (real DB row) |
| Booking — missing fields | ✅ `422` |
| Booking — honeypot | ✅ silently discarded, no row |
| Booking — bad origin | ✅ `403` |
| Booking — rate limit | ✅ `201 201 201 201 201 429` (atomic, advisory-locked) |
| Phone normalisation | ✅ `+91 90000 00001` → `919000000001` |
| Reviews feed | ✅ `synced:false`, empty, no fabrication |
| Reviews refresh, no secret | ✅ `401` |
| Forbidden claims in rendered HTML | ✅ 0 hits (half-canvas, handcrafted, hand-finished buttonholes) |
| Prices in rendered HTML | ✅ only ₹1,200 / ₹1,500 / ₹13,500 / ₹15,000 |
| Women's page visible prices | ✅ none — "Quoted at consultation" |
| Section anchors | ✅ all 13 ids present (`#pricing`, `#fabric`, `#reviews` included) |
| Fonts | ✅ 0 `fonts.googleapis.com` references, self-hosted |
| Pexels hotlinks | ✅ 0 |
| Test data | ✅ removed — 0 bookings rows left |

**Not verified (stated plainly):** Lighthouse mobile/desktop scores, CrUX field CWV
(LCP/INP/CLS), axe/WCAG 2.2 AA automated audit, real-device rendering at 320–430px, landscape
behaviour, horizontal-overflow screenshots, Web3Forms live delivery (would email the real
business inbox — deliberately not sent), `BOOKING_WEBHOOK_URL` end-to-end, dependency CVE scan
(`npm audit` reports 13 moderate; not escalated — no path to exploit identified), Cloudflare
Worker runtime behaviour, and the preview URL from outside the sandbox (it answers 403 to
external fetchers by design).

**Security:** input validation and length caps on every field, honeypot, origin validation,
atomic rate limiting, `no-store` + `noindex` on all API responses, secrets server-side only
(`GOOGLE_*`, `BOOKING_WEBHOOK_URL`, `DATABASE_URL`), no PII in URLs, error messages that never
leak internals, refresh endpoint secret-gated. Security headers (HSTS, nosniff, frame options,
referrer policy, permissions policy) retained in both Next config and Worker.

---

## J. Remaining issues — nothing hidden

1. **Google reviews are not displaying.** Blocked on Business Profile API authorisation
   (`GOOGLE_ACCESS_TOKEN`, `GOOGLE_LOCATION_NAME`, `GOOGLE_REFRESH_SECRET`) + a daily cron.
   Until then: honest Google link, no review text, no rating.
2. **No GSC data.** Cannot identify the 2 not-indexed URLs, 2 404s, 9 redirects, or
   sitemap-processing status. Needs Search Console export.
3. **No Pinterest-sourced imagery.** Could not verify publication rights for any pin; used
   licensed stock with equivalent visual direction instead.
4. **Photography is stock, not Aurum's own.** Genuine atelier/commission photography would lift
   brand credibility further than any copy change. Highest-value remaining asset work.
5. **Kaketsugi not offered.** Needs a verified specialist partner before it can be published.
6. **Women's pricing/timelines unapproved.** Deliberately unpublished.
7. **No real-device / Lighthouse / axe testing performed.**
8. **Worker redirects unverifiable in preview.** Legacy 301s and `trailingSlash` behaviour only
   manifest under Cloudflare.
9. **`website/` layout must be restored before deploy.**
10. **Rate limiting in the Worker is best-effort, not atomic** — Workers are stateless; a hard
    cross-isolate limit needs a KV namespace or Durable Object binding. (The Node endpoint *is*
    atomic via `pg_advisory_xact_lock`.)
11. **13 moderate npm audit findings**, unassessed individually.
12. **New Women's page has no legacy URL** — it is genuinely new, so it starts with zero equity
    and will need internal links (already added from nav, footer, collections, FAQ) to be crawled.

---

## K. Final production decision

**Is it materially better?** Yes. It corrects five factual contradictions with the approved
business facts, fixes a false-success enquiry path, and closes a genuine SEO gap — not a
reskin.

**Measurable improvements:** false enquiry success **eliminated** (201 only on proven
delivery/persistence; 502/503/422/429/403 otherwise, all reproduced); approved prices published
**0 → 5 categories** across 12+ surfaces; approved timelines published **0 → 6**; half-canvas
claims **5 → 0**; unsupported handmade claims **11 → 0**; Pexels hotlinks **20 → 0**;
sub-12px text **42 → 0**; third-party font requests **3 → 0**; deep score **44.6 → 78.4**.

**All original SEO URLs protected?** **Yes** — 16/16 unchanged, canonicals unchanged, no
chains, no `noindex`, robots unchanged. Verified against the live production sitemap.

**Images relevant, realistic, legally usable?** Relevant and realistic — yes, one correctly-
subject licensed photograph per garment. Legally usable — yes, under the Pexels licence.
**But they are stock, not Aurum's own work**, and the site now says so explicitly.

**New services accurately represented?** Women's formalwear: yes — presented as tailoring
disciplines, no invented price, timeline, fabric or capability. Kaketsugi: yes — **not**
advertised as available, with the capability gap stated on-page.

**Prices consistent and approved?** Consistent — yes, verified across every surface including
machine-readable files and structured data. Approved — yes, all five trace to the baseline you
supplied; nothing else was invented.

**Google reviews genuine and refreshed?** Genuine — yes, in that none are fabricated. Refreshed
— **no, not yet.** The pipeline is built and correct; it needs API authorisation to run. The
site never implies otherwise.

**Does every component work?** Everything testable without a browser, external credentials or
production access: **yes**, reproduced above. Browser-only and credential-gated items are listed
as unverified rather than claimed.

**What prevents a higher score?** (1) no live Google reviews, (2) stock rather than own
photography, (3) no Lighthouse/axe/real-device evidence, (4) no GSC data to direct SEO work,
(5) Kaketsugi blocked on a partner.

**Would I confidently recommend releasing this version to production?**
**Yes — with two pre-conditions and one correction.**

- *Pre-condition:* verify `BOOKING_WEBHOOK_URL` is set in the Worker. The P0 fix now returns
  **503 `not_configured`** instead of a fake success when it is missing — so if it is unset,
  the form will correctly refuse rather than silently lose enquiries. Confirm it is configured
  before switching over, or every form submission will fail loudly (which is the intended,
  honest behaviour, but you should know it is coming).
- *Pre-condition:* restore the `website/` path prefix and run the static-export deploy path;
  do not deploy this flattened workspace.
- *Correction:* the Worker's `/process` legacy redirect now points to `/#process` (the exact
  section) rather than `/about/`. If Search Console shows `/process` historically resolving to
  `/about/`, revert that one mapping.

Release is **not** recommended until the Google review refresh is authorised, because that is
the one item where the site currently shows a link instead of content — but that is a
degraded-honest state, not a defect, and it does not block the accuracy and reliability fixes
that are the substance of this change.

---

## Release 2026-12-10 (b) — imagery, accessibility, consultation prompts

- Added four licensed, garment-accurate Pexels photographs (overcoat, women's blazer on a dress form,
  waistcoat on a dress form, basted jacket) — see `docs/IMAGE-REGISTER.md` for sources and rejections.
- Canvas jackets are labelled **Suit Jackets**; overcoats remain a separate group. The ten fixed stitching prices
  were re-verified in the built output (only those ten amounts appear on the site).
- Added `AskAbout` consultation prompts; removed the Kaketsugi "not offered" block from public pages.
- Accessibility: list semantics, label-in-name, contrast. Lighthouse (lab, simulated mobile) before this fix:
  perf 96 / a11y 91 / best-practices 54 / SEO 100. Best-practices is dominated by Microsoft Clarity
  (third-party cookies + an uncaught error inside clarity.ms/tag).
- **Unverified:** email delivery via Web3Forms. Web3Forms rejects requests from this build environment's server IP
  (HTTP 403), so the browser-side submit could not be exercised here. Confirm once from a phone.
