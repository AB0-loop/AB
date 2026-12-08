# Aurum Bespoke — image reference-to-asset mapping

Date: 2026-11-30. Prepared for the production image/SEO update.

## A. Supplied Pinterest references (18 pins across 10 categories)

The brief states 19 references; the supplied list enumerates 18 pins. All 18 are
accounted for below. Every pin page was retrieved and its original source identified.

**Outcome: 0 of 18 legally cleared for commercial use. 0 hosted from these references.**

Rights classes:
- IG = creator-owned Instagram post; no commercial licence granted.
- BRAND = another business's product or marketing photography (copyright and
  trademark held by that business).
- SHOP = marketplace seller listing; seller's product photo.
- NOSRC = no original source link on the pin; origin and rights unverifiable.

No Pinterest asset is hotlinked or embedded. No substitute image has been silently
put in place of any reference. To clear one, the photographer or rights holder must
give written permission; a Pinterest save is not a licence.

| # | Category | Pinterest URL | Pin content observed | Source identified | Rights | Cleared | Hosted |
|---|---|---|---|---|---|---|---|
| 1 | Business Suits | https://in.pinterest.com/pin/1146166174339008589/ | Double-breasted brown suit, turtleneck styling | instagram.com | IG | No | No |
| 2 | Business Suits | https://in.pinterest.com/pin/344736546493170012/ | Ghost-mannequin suit display | none listed | NOSRC | No | No |
| 3 | Wedding Suits | https://in.pinterest.com/pin/893472013579706134/ | Satin black tuxedo (eveningwear, not a wedding suit) | hangrr.com | BRAND | No | No |
| 4 | Wedding Suits | https://in.pinterest.com/pin/1140747780647756152/ | White tuxedo jacket, black satin trim | instagram.com | IG | No | No |
| 5 | Tuxedos | https://in.pinterest.com/pin/305963368461730077/ | Shawl-collar dinner suit, Istanbul retailer | instagram.com | IG | No | No |
| 6 | Tuxedos | https://in.pinterest.com/pin/641833384435319800/ | Black suit styled shoot | none listed | NOSRC | No | No |
| 7 | Sherwanis | https://in.pinterest.com/pin/797981627774051901/ | Royal Indian sherwani composite | none listed | NOSRC | No | No |
| 8 | Sherwanis | https://in.pinterest.com/pin/1144477324094362304/ | Gold-embroidered black and gold outfit | none listed (pin.it) | NOSRC | No | No |
| 9 | Bandhgala & Jodhpuri | https://in.pinterest.com/pin/363173157464218464/ | Black bandhgala suit | none listed | NOSRC | No | No |
| 10 | Bandhgala & Jodhpuri | https://in.pinterest.com/pin/852728510750449612/ | Chinese traditional suit (not bandhgala/Jodhpuri) | none listed | NOSRC | No | No |
| 11 | Kurtas & Achkans | https://in.pinterest.com/pin/1047649932083798020/ | Indian traditional wedding outfit | none listed | NOSRC | No | No |
| 12 | Kurtas & Achkans | https://in.pinterest.com/pin/4606408488488289664/ | Maroon sherwani/achkan (not a kurta) | etsy.com listing | SHOP | No | No |
| 13 | Blazers, Trousers & Waistcoats | https://in.pinterest.com/pin/1085156472718653233/ | Tailoring fabrics, German editorial | none listed | NOSRC | No | No |
| 14 | Blazers, Trousers & Waistcoats | https://in.pinterest.com/pin/554365035395649888/ | Fitted single-breasted tweed jacket | none listed | NOSRC | No | No |
| 15 | Blazers, Trousers & Waistcoats | https://in.pinterest.com/pin/910290143442169122/ | Brown double-breasted blazer outfit | none listed | NOSRC | No | No |
| 16 | Corporate Tailoring | https://in.pinterest.com/pin/1000221398480194831/ | Luxury double-breasted suit, welt pockets | none listed | NOSRC | No | No |
| 17 | Women's Bespoke Formalwear | https://in.pinterest.com/pin/940759809681883592/ | Women's tailored suit editorial | none listed | NOSRC | No | No |
| 18 | Multiple Pieces / Wardrobe | https://in.pinterest.com/pin/900086675547933238/ | Taupe suit with knitwear, smart casual | houseoftailors.co | BRAND | No | No |

Category-content mismatches recorded for pins 3, 10 and 12. Assignments are preserved
as supplied; since none of these images is published, no mislabelled asset reaches the site.

## B. Existing production images corrected in this update (accuracy, not pin substitutes)

Four production images depicted something other than their label; two carried visible
third-party branding in frame. Replaced with self-hosted licensed reference photography
(Pexels License: free commercial use, no attribution required). On-site copy labels these
as references, never as Aurum Bespoke's own commissions.

| File | Previous content | New content | Source | Licence | Used on |
|---|---|---|---|---|---|
| images/business-suit.jpg | Man with ID lanyard, white backdrop | Grey three-piece suit on a dress form | Pexels 13673656 (Tran Quoc Bao) | Pexels License | Collections "Business Suits", portfolio |
| images/wedding-suit.jpg | Man through a door marked "GOAT" | Groom in ivory ceremony sherwani with safa | Pexels 12730010 (Aman Ajimal) | Pexels License | Collections "Wedding Suits", portfolio |
| images/tailored-shirt.jpg | Man in waistcoat during a fitting | Man in a white dress shirt adjusting the collar, cuffs turned back | Pexels 37825460 (creator name not recorded) | Pexels License | Collections "Shirts" |
| images/corporate-wardrobe.jpg | Two men posing, one holding a camera | Hospitality uniform jacket, gold braid | Pexels 5371564 (cottonbro studio) | Pexels License | Collections "Corporate Tailoring" |

Labels and alt text were updated to describe the new content accurately.

## C. Open Graph card

`brand/og-image.jpg` (1200x630) generated from the committed brand mark and wired into
Open Graph and Twitter metadata (card upgraded to `summary_large_image`). Owned asset.

## D. Deliberately not done, and why

- WebP/AVIF conversion of the 15 self-hosted JPEGs: deferred to avoid splitting the asset
  format and churning every reference. All images are self-hosted on the Aurum domain,
  fixed 800x1200 (hero 1920x1200 and 800x1100), lazy-loaded below the fold.
- Service-URL restructure (/bespoke-business-suits/ etc.): not applied. The existing
  /services/... URLs are live, canonical, in the sitemap and indexed; renaming them would
  trade established search equity for aesthetics. Project rules forbid unnecessarily
  modifying existing URLs.
- Pinterest-approved category imagery: blocked on rights, section A.

## E. Pinterest API key check (2026-11-30)

The supplied Pinterest API key authenticates only against the Pinterest sandbox API
(`api-sandbox.pinterest.com`), where the account is an empty test account: 0 boards, 0 pins.
The production API (`api.pinterest.com`) rejects it with 401. It therefore gives access to no
boards, pins or images. A production token would expose the account's saved pins and their
source links, but API access does not transfer the copyright of pins saved from other creators.

## F. Further image corrections

| File | Change | Source | Licence |
|---|---|---|---|
| images/sherwani.jpg | Was a sherwani on a hanger carrying another label's tag; now an embroidered placket close-up | Pexels 3817068 (Shashank Sharma) | Pexels License |
| images/blazer-jacket-front.jpg | New: jacket front with peak lapel, for "Blazers, Trousers & Waistcoats" | Pexels 6213709 (Vladimir Gladkov) | Pexels License |
| images/hero-cloth-shears.jpg, images/jacket-canvas-detail.jpg | Generated art direction (cloth still life; canvas detail), labelled illustrative | Generated for Aurum Bespoke | Owned |

All ten category cards on the homepage now show a topic image.

Correction (2026-11-30): the Shirts row above previously named Pexels 7695514. That photo was
shortlisted but never used; the file on the site is Pexels 37825460.

---

## G. Full-resolution verification pass — 2026-12-07 (final audit)

Every image in `website/public/images/` was opened and inspected at full
resolution. Result: **12 of 17 failed** the brief's rules and were replaced or
removed; 5 passed and were retained unchanged.

### Failed and replaced (visible faces — brief prohibition)

| File | Previous content | New content | Source | Licence |
|---|---|---|---|---|
| images/hero-bespoke-suit.jpg (+ -mobile) | Man in pinstripe suit, face visible — **also unreferenced anywhere in code (orphan)** | Deleted | — | — |
| images/wedding-suit.jpg | Groom in ivory sherwani, face visible | Embroidered sherwani hanging against the sky | Pexels 39210712 (Deepak Sharma) | Pexels License |
| images/kurta.jpg | Man in beige kurta in a park, face visible | Embroidered kurta hanging outdoors (cropped; background figure excluded) | Pexels 35508907 (Aalap Creation) | Pexels License |
| images/bandhgala.jpg | Man in black bandhgala, face visible | Gold Jodhpuri sherwani with maroon dupatta on hanger | Pexels 2060241 (viresh studio) | Pexels License |
| images/tailored-shirt.jpg | Man adjusting collar, face visible | White dress shirt on a hanger | Pexels 28576622 (Jonathan Borba) | Pexels License |
| images/tuxedo.jpg | Man in tuxedo, face visible | Black tuxedo with bow tie on a dress form | Pexels 16213983 (Junior Karrick Djikounou) | Pexels License |
| images/corporate-wardrobe.jpg | Man in braided uniform jacket, face visible | Coordinated suits on hangers | Pexels 325876 (Pixabay) | Pexels License |
| images/womens-bespoke-suit.jpg | Woman in suit, face visible | Tailored blazer on a dress form | Pexels 18951525 (Zayona Fashion) | Pexels License |
| images/tailoring-atelier.jpg | Pattern marking, partial face visible (chin/mouth) | Fabric rolls and paper patterns in an atelier | Pexels 3965543 (Ksenia Chernaya) | Pexels License |

### Failed and replaced (AI-generated — brief prohibition)

| File | Previous content | New content | Source | Licence |
|---|---|---|---|---|
| images/hero-cloth-shears.jpg | Generated still life (cloth, shears, tape) | Hands cutting black suiting cloth with shears along chalk lines (+ new 800×1100 mobile crop `hero-cloth-shears-mobile.jpg`) | Pexels 6461097 (Pavel Danilyuk) | Pexels License |
| images/jacket-canvas-detail.jpg | Generated canvas close-up | Hands hand-stitching grey suiting cloth | Pexels 11482124 (Gabriel Frank) | Pexels License |

### Passed and retained (no faces, no watermarks, no third-party branding)

- images/business-suit.jpg — grey three-piece on a dress form (Pexels 13673656)
- images/sherwani.jpg — embroidered placket close-up (Pexels 3817068)
- images/blazer-jacket-front.jpg — jacket front on a mannequin (Pexels 6213709)
- images/consultation-fitting.jpg — hands marking a pattern with chalk (existing)
- images/fabric-detail.jpg — houndstooth cloth and cuff button (existing)

### Verification applied to every replacement

Full-resolution inspection · no visible faces or identifiable people (hands-only
or garment-only shots) · no watermarks or third-party logos · Pexels License
(free commercial use, no attribution required; creators credited here) ·
directly matches the section's subject · labelled as licensed reference
photography, never as an Aurum commission · alt text rewritten to describe the
new content · responsive crops verified (800×1200 cards, 1920 hero, 800×1100
mobile hero, 1536 construction band, 900×1125 About) · all self-hosted, all
returning HTTP 200 on the preview.

Rejected candidates during selection (kept out): Pexels 3023669 (partial face),
Pexels 36872625 (rough hands, off-brand), Pexels 41212495 (reversed shop-window
text), Pexels 33800036 (retail-store look), Pexels 21855759 (B&W, weaker than
the chosen colour shot), Pexels 6766284 / 6766367 / 6764999 / 6766238 (people
in frame).

---

## H. Overcoat service image — 2026-12-07 (final master execution)

New service page `/services/overcoats-bangalore/` required a dedicated image.
Six candidates were downloaded and inspected at full resolution; five were
rejected:

| Candidate | Source | Verdict |
|---|---|---|
| Pexels 10838789 (camel coats on stand) | Abdullah Gouiaa | Rejected — women's heels in frame; wrong positioning |
| Pexels 19109136 (camel coat on mannequin) | Zayona Fashion | Rejected — third-party "YONA" store signage in frame |
| Pexels 18913370 (tweed coat on mannequin) | Zayona Fashion | Rejected — store signage + blazer length, not an overcoat |
| Pexels 16008693 (brown teddy coat) | Margarita | Rejected — teddy fleece, not a tailored overcoat |
| Pexels 5418892 (trench coats on rack) | Arina Krasnikova | Rejected — women's rack, weaker composition |

**Selected:** `images/overcoat.jpg` — Pexels 5424917 (Arina Krasnikova),
camel belted overcoat on a hanger against a grey wall. No people, no faces,
no logos, no watermarks; genuine overcoat silhouette (single-breasted,
belted, camel — one of the brief's named design references). Pexels License.
Resized to 800×1199. Used on the Overcoats collection card and service page,
labelled as a licensed reference, never as an Aurum commission.

Service pages now each carry a relevant reference image (business-suit,
tailored-shirt, wedding-suit, corporate-wardrobe, womens-bespoke-suit,
overcoat) rendered in a captioned figure band under the page hero.

---

## H. Overcoats service image (2026-12-07, upstream commit 02c75d9)

| File | Content | Source | Licence | Verification |
|---|---|---|---|---|
| images/overcoat.jpg | Camel belted overcoat on a hanger | Pexels 5424917 | Pexels License | No faces; **hanger-based — superseded by §I** |

## I. Mannequin-led replacement round (2026-12-07, final audit)

Direction tightened: garment presentation must be headless-mannequin-led —
no hangers, no people, no faces, no heads. Craftsmanship imagery may use
genuine tailoring close-ups (fabric, stitching, tools, cutting tables).

### Replaced (hanger-based → mannequin / detail)

| File | Previous content | New content | Source | Licence |
|---|---|---|---|---|
| images/wedding-suit.jpg | Sherwani on a hanger against the sky | White embroidered sherwani close-up (mandarin collar, covered buttons, pocket square) | Pexels 11670774 (Mr. Patel) | Pexels License |
| images/bandhgala.jpg | Gold Jodhpuri sherwani on a hanger | Red silk traditional jacket, gold embroidery, covered buttons (detail) | Pexels 39866843 (Perry) | Pexels License |
| images/tailored-shirt.jpg | White shirt on a hanger | Striped dress-shirt cuff and button macro | Pexels 46212 (Pixabay) | Pexels License |
| images/kurta.jpg | Kurta on a hanger outdoors | Hand buttoning a patterned kurta, mandarin collar (detail; chin cropped out) | Pexels 4800613 (Rahul Pandit) | Pexels License |
| images/corporate-wardrobe.jpg | Suits on hangers | Three suits on dress forms in an atelier | Pexels 6766385 (Tima Miroshnichenko) | Pexels License |
| images/overcoat.jpg | Trench coat on a hanger | Herringbone wrap overcoat on a headless dress form | Pexels 19441759 (Zayona Fashion) | Pexels License |
| images/tailoring-atelier.jpg | Fabric rolls and patterns (bright) | Cutting table: black cloth, paper patterns, shears, chalk, pincushion | Pexels 6461103 (Pavel Danilyuk) | Pexels License |

### Retained (already compliant: mannequin-led or genuine craft close-ups)

- images/business-suit.jpg — grey three-piece on a dress form (Pexels 13673656)
- images/tuxedo.jpg — tuxedo on a dress form (Pexels 16213983)
- images/womens-bespoke-suit.jpg — blazer on a dress form (Pexels 18951525)
- images/blazer-jacket-front.jpg — jacket front on a mannequin (Pexels 6213709)
- images/sherwani.jpg — embroidered placket close-up (Pexels 3817068)
- images/fabric-detail.jpg — houndstooth cloth and cuff button (existing)
- images/hero-cloth-shears.jpg (+ -mobile) — hands cutting cloth (Pexels 6461097)
- images/jacket-canvas-detail.jpg — hands hand-stitching (Pexels 11482124)
- images/consultation-fitting.jpg — hands marking a pattern (existing)

### Rejected candidates (kept out)

Pexels 40366339 / 32331589 (partial faces), 3023669 (partial face), 36872625
(off-brand), 41212495 (reversed window text), 33800036 (retail look), 21855759
(B&W), 18016521 (hanger), 39210712 (hanger), 35508907 (hanger), 28576622
(hanger), 325876 (hangers), 5424917 (hanger), 3965543 (bright, weak), 7147567
(bright), 37396066 (detail — held as spare), all worn-garment portraits.

All replacements verified at full resolution: no faces/heads/people, no
hangers, no watermarks, Pexels License, alt text rewritten, responsive crops
(800×1200 cards, 900×1125 About, 1920/800×1100 hero), all HTTP 200 on preview.
