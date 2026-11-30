import { sql } from "drizzle-orm";
import { db } from "@/db";
import { bookings } from "@/db/schema";
import { clean, parseEnquiry } from "@/site/lib/enquiry";

/**
 * POST /api/bookings — Node/PostgreSQL path (preview and any Node host).
 *
 * Response contract (the browser relies on it):
 *   stored: true   only when the row is committed to PostgreSQL.
 *   stored: false  for validation errors, rate limits, honeypot hits and failures.
 * A generic 200 never means "saved".
 */

export const dynamic = "force-dynamic";

const MAX_REQUESTS_PER_WINDOW = 5;

const NO_STORE_HEADERS = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };

function json(body: Record<string, unknown>, status: number) {
  return Response.json(body, { status, headers: NO_STORE_HEADERS });
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip =
    forwarded || request.headers.get("x-real-ip") || request.headers.get("cf-connecting-ip") || "unknown";
  return ip.slice(0, 64);
}

/**
 * Atomic fixed-window counter. One statement inserts or increments the row for
 * this client and 10-minute window, so concurrent requests cannot bypass the limit.
 */
async function hitRateLimit(key: string): Promise<number> {
  const result = await db.execute(sql`
    insert into booking_rate_limits (key, window_start, hits)
    values (${key}, to_timestamp(floor(extract(epoch from now()) / 600) * 600), 1)
    on conflict (key, window_start)
    do update set hits = booking_rate_limits.hits + 1
    returning hits
  `);
  const row = result.rows[0] as { hits?: number | string } | undefined;
  return Number(row?.hits ?? 0);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, stored: false, error: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never fill this field. Bots get a neutral reply and nothing is stored.
  const honeypot =
    typeof body === "object" && body !== null ? clean((body as Record<string, unknown>).company, 80) : "";
  if (honeypot) return json({ ok: true, stored: false, id: null }, 201);

  const parsed = parseEnquiry(body);
  if (!parsed.ok) {
    return json({ ok: false, stored: false, error: parsed.error, field: parsed.field }, 422);
  }

  let hits = 0;
  try {
    hits = await hitRateLimit(clientKey(request));
  } catch {
    // Fail open: a broken counter must never drop a genuine consultation request.
    hits = 0;
  }
  if (hits > MAX_REQUESTS_PER_WINDOW) {
    return json(
      {
        ok: false,
        stored: false,
        error: "Too many enquiries from this connection. Please wait a few minutes, or message us on WhatsApp.",
      },
      429,
    );
  }

  const enquiry = parsed.enquiry;
  try {
    const [row] = await db
      .insert(bookings)
      .values({
        name: enquiry.name,
        phone: enquiry.phone,
        email: enquiry.email,
        city: enquiry.city,
        requirement: enquiry.requirement,
        preferredDate: enquiry.preferredDate,
        notes: null,
        source: enquiry.source,
      })
      .returning({ id: bookings.id });
    return json({ ok: true, stored: true, id: row?.id ?? null }, 201);
  } catch {
    return json(
      { ok: false, stored: false, error: "We could not save your enquiry. Please use WhatsApp or email." },
      503,
    );
  }
}
