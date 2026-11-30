#!/usr/bin/env node
/**
 * Generates public/brand/og-image.jpg (1200×630), the Open Graph and Twitter card image
 * referenced by the layout and structured data. The live site returned 404 for this file,
 * so it is generated from the committed brand mark.
 *
 *   node scripts/make-og.mjs
 */
import sharp from "sharp";

const MARK = "public/brand/aurum-mark-v2.png";
const OUT = "public/brand/og-image.jpg";
const INK = { r: 9, g: 9, b: 10, alpha: 1 };

const card = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#09090a"/>
  <text x="600" y="470" text-anchor="middle" font-family="Georgia, serif" font-size="60" fill="#ece7dc" letter-spacing="12">AURUM BESPOKE</text>
  <text x="600" y="530" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#c8a45c" letter-spacing="7">FIT THAT SPEAKS BEFORE YOU DO</text>
  <rect x="520" y="560" width="160" height="1" fill="#c8a45c"/>
  <text x="600" y="598" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="#9b958a" letter-spacing="4">BESPOKE TAILORING · BENGALURU</text>
</svg>`);

const mark = await sharp(MARK)
  .resize(260, 260, { fit: "contain", background: INK })
  .flatten({ background: INK })
  .png()
  .toBuffer();

await sharp(card)
  .composite([{ input: mark, top: 90, left: 470 }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(OUT);

console.log(`  ✓ ${OUT}`);
