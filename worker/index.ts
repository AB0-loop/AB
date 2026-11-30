/**
 * Aurum Bespoke — Cloudflare Worker.
 *
 * Serves the statically exported site from Cloudflare's edge and handles the
 * enquiry endpoint. Secrets live in Worker secrets, never in the bundle.
 *
 * Enquiry storage: the Worker forwards each validated enquiry to
 * BOOKING_WEBHOOK_URL (set as a Worker secret). If that secret is missing, or
 * the forward fails, the Worker answers 503/502 with stored:false, so the
 * browser never reports a saved enquiry that was not stored.
 */

import { clean, parseEnquiry } from "../src/site/lib/enquiry";

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  BOOKING_WEBHOOK_URL?: string;
  /** "preview" for the staging Worker: noindex everywhere and disallow-all robots. */
  SITE_ENV?: string;
}

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
};

const ROBOTS = `User-agent: Googlebot
User-agent: Googlebot-Image
User-agent: Bingbot
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: ClaudeBot
User-agent: Claude-User
User-agent: Google-Extended
Allow: /
Disallow: /api/

User-agent: *
Allow: /
Disallow: /api/
Disallow: /thank-you
Disallow: /thank-you/

Host: https://aurumbespoke.com
Sitemap: https://aurumbespoke.com/sitemap.xml
`;

const SAVE_FAILED = "We could not save your enquiry. Please use WhatsApp or email.";

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      ...SECURITY_HEADERS,
    },
  });
}

async function handleBooking(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json({ ok: false, stored: false, error: "Method not allowed" }, 405);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, stored: false, error: "Invalid request" }, 400);
  }

  // Honeypot: bots receive a neutral reply and nothing is forwarded.
  const honeypot =
    typeof body === "object" && body !== null ? clean((body as Record<string, unknown>).company, 80) : "";
  if (honeypot) return json({ ok: true, stored: false, id: null }, 201);

  const parsed = parseEnquiry(body);
  if (!parsed.ok) {
    return json({ ok: false, stored: false, error: parsed.error, field: parsed.field }, 422);
  }

  const sink = env.BOOKING_WEBHOOK_URL;
  if (!sink) {
    return json(
      { ok: false, stored: false, error: "Enquiry storage is not configured. Please use WhatsApp or email." },
      503,
    );
  }

  try {
    const res = await fetch(sink, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...parsed.enquiry,
        receivedAt: new Date().toISOString(),
        site: "aurumbespoke.com",
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return json({ ok: false, stored: false, error: SAVE_FAILED }, 502);
    return json({ ok: true, stored: true, id: null }, 201);
  } catch {
    return json({ ok: false, stored: false, error: SAVE_FAILED }, 502);
  }
}

const LEGACY: Record<string, string> = {
  "/collections": "/services/bespoke-suits-bangalore/",
  "/portfolio": "/#portfolio",
  "/gallery": "/#portfolio",
  "/process": "/about/",
  "/faq": "/contact/",
  "/book": "/booking/",
  "/index.html": "/",
};

const handler = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.protocol === "http:" || url.hostname === "www.aurumbespoke.com") {
      url.protocol = "https:";
      if (url.hostname === "www.aurumbespoke.com") url.hostname = "aurumbespoke.com";
      return Response.redirect(url.toString(), 301);
    }

    const bare = url.pathname.replace(/\/+$/, "") || "/";
    if (LEGACY[bare]) {
      const destination = new URL(LEGACY[bare], url.origin);
      destination.search = url.search;
      return Response.redirect(destination.toString(), 301);
    }

    if (url.pathname === "/robots.txt") {
      const robots = env.SITE_ENV === "preview" ? "User-agent: *\nDisallow: /\n" : ROBOTS;
      return new Response(robots, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=300, s-maxage=3600",
          "X-Robots-Tag": "all",
          ...SECURITY_HEADERS,
        },
      });
    }

    if (url.pathname === "/api/bookings" || url.pathname === "/api/bookings/") {
      const res = await handleBooking(request, env);
      const headers = new Headers(res.headers);
      headers.set("X-Robots-Tag", "noindex, nofollow");
      return new Response(res.body, { status: res.status, headers });
    }

    if (url.pathname === "/api/health" || url.pathname === "/api/health/") {
      return json({ ok: true, runtime: "cloudflare-workers" });
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);
    for (const [key, value] of Object.entries(SECURITY_HEADERS)) headers.set(key, value);
    if (env.SITE_ENV === "preview") headers.set("X-Robots-Tag", "noindex, nofollow");

    if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/brand/") || url.pathname.startsWith("/images/")) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    }

    if (
      [
        "/sitemap.xml",
        "/llms.txt",
        "/llms-full.txt",
        "/brand.json",
        "/entity.json",
        "/manifest.webmanifest",
      ].includes(url.pathname)
    ) {
      headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400");
      headers.set("X-Robots-Tag", "all");
    }

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};

export default handler;
