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
