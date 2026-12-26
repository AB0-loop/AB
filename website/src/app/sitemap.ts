import type { MetadataRoute } from "next";
import {
  COLLECTIONS,
  CONFIG,
  HERO_IMAGE,
  JOURNAL_PAGES,
  LOCATION_PAGES,
  PORTFOLIO,
  SERVICE_PAGES,
} from "@/site/lib/site";

export const dynamic = "force-static";

/**
 * Evaluated once at build time and baked into the static export, so the
 * sitemap reflects when the site was actually last generated.
 */
const BUILD_TIME = new Date().toISOString();

/** Images that render on the homepage, listed so image search can discover them. */
const HOME_IMAGES = Array.from(
  new Set([
    HERO_IMAGE.src,
    ...COLLECTIONS.flatMap((c) => (c.image ? [c.image] : [])),
    ...PORTFOLIO.map((p) => p.image),
    "/images/atelier-original.jpg",
  ]),
).map((src) => `${CONFIG.websiteUrl}${src}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/about/", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/booking/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy/", priority: 0.2, changeFrequency: "yearly" as const },
  ];

  // lastModified gives crawlers a recrawl signal for pages whose content
  // genuinely changed in this release (pricing, timelines, fabric policy).
  const MODIFIED: Record<string, string> = {
    "/": BUILD_TIME,
    "/about/": BUILD_TIME,
    "/contact/": BUILD_TIME,
    "/booking/": BUILD_TIME,
    "/privacy/": "2025-01-01",
  };
  const modified = (path: string) => ({ lastModified: MODIFIED[path] ?? BUILD_TIME });

  return [
    ...fixed.map((item) => ({
      url: `${CONFIG.websiteUrl}${item.path}`,
      priority: item.priority,
      changeFrequency: item.changeFrequency,
      ...modified(item.path),
      ...(item.path === "/" ? { images: HOME_IMAGES } : {}),
    })),
    ...SERVICE_PAGES.map((item) => ({
      url: `${CONFIG.websiteUrl}/services/${item.slug}/`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
      lastModified: BUILD_TIME,
    })),
    ...LOCATION_PAGES.map((item) => ({
      url: `${CONFIG.websiteUrl}/locations/${item.slug}/`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
      lastModified: BUILD_TIME,
    })),
    ...JOURNAL_PAGES.map((item) => ({
      url: `${CONFIG.websiteUrl}/journal/${item.slug}/`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
      lastModified: BUILD_TIME,
    })),
  ];
}
