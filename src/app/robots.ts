import type { MetadataRoute } from "next";
import { CONFIG } from "@/site/lib/site";

export const dynamic = "force-static";

const SEARCH_AND_AI_BOTS = [
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  // The preview deployment must never be crawled or indexed.
  if (process.env.SITE_ENV === "preview") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: [
      { userAgent: SEARCH_AND_AI_BOTS, allow: "/", disallow: "/api/" },
      { userAgent: "*", allow: "/", disallow: ["/api/", "/thank-you", "/thank-you/"] },
    ],
    sitemap: `${CONFIG.websiteUrl}/sitemap.xml`,
    host: CONFIG.websiteUrl,
  };
}
