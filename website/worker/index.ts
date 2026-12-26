/**
 * Aurum Bespoke — Cloudflare Worker.
 *
 * Serves the statically exported site straight from Cloudflare's edge and
 * handles the API endpoints. Secrets live in Worker secrets, never in the
 * bundle or the repository.
 *
 * ENQUIRY RELIABILITY (P0 fix)
 * ---------------------------
 * The previous version returned `200 { ok: true }` even when no delivery
 * webhook was configured, and swallowed webhook failures with
 * `.catch(() => undefined)`. A customer could therefore see a success
 * message for an enquiry that was neither stored nor delivered.
 *
 * This version distinguishes the four real outcomes:
 *   received       -> the request reached the Worker and passed validation
 *   delivered      -> the delivery sink accepted it (only path to success)
 *   not_configured -> no delivery sink is configured; the form is told so
 *   failed         -> the sink rejected or could not be reached
 *
 * `ok: true` is only ever returned when delivery actually succeeded.
 */

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  BOOKING_WEBHOOK_URL?: string;
  /** Canonical origin for the booking endpoint's origin check (preview override). */
  SITE_ORIGIN?: string;
}

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
};

/**
 * Canonical origin for the booking endpoint's origin check. Defaults to the
 * production apex; preview/staging deployments override it with the
 * SITE_ORIGIN Worker var (e.g. the workers.dev URL) so the form can be
 * exercised end-to-end before release. Production behaviour is unchanged.
 */
const siteOrigin = (env: Env) => (env.SITE_ORIGIN ?? "https://aurumbespoke.com").replace(/\/$/, "");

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

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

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

/**
 * Best-effort flood protection.
 *
 * Workers are stateless, so without a KV namespace or Durable Object binding
 * this cannot be a hard, cross-isolate limit — it is deliberately labelled as
 * such rather than presented as atomic. A binding is the correct production
 * answer and is called out in the delivery report.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.length === 0) hits.delete(k);
  }
  return false;
}

async function handleBooking(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed" }, 405);
  }

  // Origin validation — the form is only ever submitted from our own site.
  const origin = request.headers.get("origin");
  if (origin && origin !== siteOrigin(env)) {
    return json({ ok: false, error: "Request not accepted from this origin." }, 403);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid request" }, 400);
  }

  // Honeypot: silently accept and discard bot submissions.
  if (clean(body.company, 80)) return json({ ok: true, id: null }, 201);

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const city = clean(body.city, 160) || clean(body.area, 160);
  const requirement = clean(body.requirement, 160) || clean(body.service, 160);
  const email = clean(body.email, 160);

  if (!name || !phone || !city || !requirement) {
    return json({ ok: false, error: "Please complete the required fields." }, 422);
  }
  if (phone.replace(/\D/g, "").length < 7) {
    return json({ ok: false, error: "Invalid phone number." }, 422);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: "Invalid email address." }, 422);
  }

  if (rateLimited(phone.replace(/\D/g, ""))) {
    return json(
      { ok: false, error: "Too many requests. Please try again in a few minutes." },
      429,
    );
  }

  const sink = env.BOOKING_WEBHOOK_URL;
  if (!sink) {
    // No delivery route exists. Reporting success here would be a lie.
    return json(
      {
        ok: false,
        status: "not_configured",
        error:
          "This form is not currently connected to our atelier. Please contact us on WhatsApp or by email instead.",
      },
      503,
    );
  }

  let delivered = false;
  let lastError = "";
  for (let attempt = 1; attempt <= 3 && !delivered; attempt++) {
    try {
      const res = await fetch(sink, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email: email || null,
          city,
          preferredDate: clean(body.preferredDate, 40) || null,
          requirement,
          occasion: clean(body.occasion, 80) || null,
          groupSize: clean(body.groupSize, 40) || null,
          notes: clean(body.notes, 1000) || null,
          source: clean(body.source, 40) || "website",
          receivedAt: new Date().toISOString(),
        }),
      });
      delivered = res.ok;
      if (!delivered) lastError = `delivery sink responded ${res.status}`;
    } catch (err) {
      lastError = err instanceof Error ? err.message : "network error";
    }
    if (!delivered && attempt < 3) {
      await new Promise((resolve) => setTimeout(resolve, 250 * attempt));
    }
  }

  if (!delivered) {
    return json(
      {
        ok: false,
        status: "failed",
        error:
          "We could not send your request right now. Please message us on WhatsApp or email hello@aurumbespoke.com and we will pick it up personally.",
        detail: lastError,
      },
      502,
    );
  }

  return json({ ok: true, status: "delivered", delivered: true }, 201);
}

/**
 * Legacy routes. Every entry is a single 301 to a canonical destination —
 * never a chain. The four routes the brief calls out individually
 * (/gallery/, /book/, /collections/, /process/) are all covered here.
 */
const LEGACY: Record<string, string> = {
  "/collections": "/services/bespoke-suits-bangalore/",
  "/portfolio": "/#portfolio",
  "/gallery": "/#portfolio",
  // Destination unchanged from production: this redirect is already crawled and
  // processed by Google, so altering it buys nothing and risks re-processing.
  "/process": "/about/",
  "/faq": "/#faq",
  "/book": "/booking/",
  "/index.html": "/",
};

const handler = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Canonicalise to the apex over HTTPS with a single hop.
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
      const isPreview = url.hostname.endsWith(".workers.dev");
      return new Response(isPreview ? "User-agent: *\nDisallow: /\n" : ROBOTS, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=300, s-maxage=3600",
          "X-Robots-Tag": isPreview ? "noindex, nofollow" : "all",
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

    /**
     * Public review feed on the edge runtime.
     *
     * `scripts/build-static.mjs` parks `src/app/api` during the static export,
     * so the Node route that mirrors Google reviews is not present in
     * production and the Worker has no database binding to read from. Rather
     * than answering with the 404 page (which the client would have to parse
     * and reject), we return the exact shape the client expects with an empty
     * list and `synced: false` — the honest state on this runtime. The UI then
     * shows its "read reviews on Google" fallback instead of inventing content.
     */
    if (url.pathname === "/api/reviews" || url.pathname === "/api/reviews/") {
      return json({
        ok: false,
        synced: false,
        lastSyncAt: null,
        lastSyncStatus: null,
        reviews: [],
        googleProfileUrl: "https://share.google/v4mBSOxk5qlljYpMV",
        error: "Review mirror is not available on the edge runtime.",
      });
    }

    // Page URLs are canonical with a trailing slash. The asset server answers a
    // missing slash with a temporary 307, which search engines treat as "may
    // change". Issue the permanent redirect here instead, in a single hop.
    if (
      (request.method === "GET" || request.method === "HEAD") &&
      url.pathname !== "/" &&
      !url.pathname.endsWith("/") &&
      !/\.[a-z0-9]{1,12}$/i.test(url.pathname) &&
      !url.pathname.startsWith("/_next/") &&
      !url.pathname.startsWith("/api/") &&
      !url.pathname.startsWith("/.well-known/")
    ) {
      const destination = new URL(url.toString());
      destination.pathname = `${url.pathname}/`;
      return Response.redirect(destination.toString(), 301);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);
    for (const [key, value] of Object.entries(SECURITY_HEADERS)) headers.set(key, value);
    if (url.hostname.endsWith(".workers.dev")) {
      headers.set("X-Robots-Tag", "noindex, nofollow");
    }

    if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/brand/")) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    }
    // Self-hosted imagery: long-lived cache, immutable filenames.
    if (url.pathname.startsWith("/images/")) {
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
