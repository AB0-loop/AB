import { db } from "@/db";
import { bookings } from "@/db/schema";
import { and, eq, gte, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

type Payload = {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  /** Deep-link aliases accepted from multipage CTAs. */
  area?: string;
  service?: string;
  preferredDate?: string;
  requirement?: string;
  occasion?: string;
  groupSize?: string;
  notes?: string;
  source?: string;
  /** Honeypot — real people never fill this in. */
  company?: string;
};

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function json(data: unknown, status: number) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

/**
 * Atomic rate limiting.
 *
 * The window count and the insert happen inside a single transaction with a
 * row lock, so two concurrent requests from the same phone number cannot both
 * pass the check — the limit is genuinely atomic rather than best-effort.
 */
const WINDOW_MINUTES = 10;
const MAX_PER_WINDOW = 5;

export async function POST(request: Request) {
  // Origin validation: the form only ever posts from our own origin.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return json({ ok: false, error: "Request not accepted from this origin." }, 403);
      }
    } catch {
      return json({ ok: false, error: "Invalid request" }, 400);
    }
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return json({ ok: false, error: "Invalid request" }, 400);
  }

  // Silently accept and discard bot submissions.
  if (clean(body.company, 80)) {
    return json({ ok: true, id: null }, 201);
  }

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const city = clean(body.city, 160) || clean(body.area ?? "", 160);
  const requirement = clean(body.requirement, 160) || clean(body.service ?? "", 160);
  const email = clean(body.email, 160);
  const preferredDate = clean(body.preferredDate, 40);
  const source = clean(body.source, 40) || "website";

  if (!name || !phone || !city || !requirement) {
    return json({ ok: false, error: "Please complete the required fields." }, 422);
  }
  // Normalise to digits for validation and rate limiting (handles +91, spaces,
  // dashes and the 0-trunk prefix).
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return json({ ok: false, error: "Invalid phone number." }, 422);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: "Invalid email address." }, 422);
  }

  // Email delivery happens in the browser via Web3Forms (their free plan only
  // accepts client-side calls). This endpoint is the durable record: a row
  // here is the only proof the enquiry was actually received.
  try {
    const result = await db.transaction(async (tx) => {
      // Serialise on the advisory lock keyed to this phone number so the
      // count-then-insert below cannot race.
      await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${digits}))`);

      const since = new Date(Date.now() - WINDOW_MINUTES * 60 * 1000);
      const counted = await tx
        .select({ n: sql<number>`count(*)::int` })
        .from(bookings)
        .where(and(eq(bookings.phone, digits), gte(bookings.createdAt, since)));

      if ((counted[0]?.n ?? 0) >= MAX_PER_WINDOW) {
        return { limited: true as const };
      }

      const [row] = await tx
        .insert(bookings)
        .values({
          name,
          phone: digits,
          city,
          requirement,
          email: email || null,
          preferredDate: preferredDate || null,
          occasion: clean(body.occasion, 80) || null,
          groupSize: clean(body.groupSize, 40) || null,
          notes: clean(body.notes, 1000) || null,
          source,
        })
        .returning({ id: bookings.id });

      return { limited: false as const, id: row?.id ?? null };
    });

    if (result.limited) {
      return json(
        { ok: false, error: "Too many requests. Please try again in a few minutes." },
        429,
      );
    }

    // Persisted: this is the only state in which we may report success.
    return json({ ok: true, status: "persisted", id: result.id }, 201);
  } catch {
    // Persistence failed. We must NOT claim the enquiry was received.
    return json(
      {
        ok: false,
        status: "failed",
        error:
          "We could not record your request just now. Please message us on WhatsApp or email hello@aurumbespoke.com so nothing is lost.",
      },
      502,
    );
  }
}

/** Health/debug: confirms the table is reachable without exposing any PII. */
export async function GET() {
  try {
    const rows = await db
      .select({ n: sql<number>`count(*)::int` })
      .from(bookings);
    return json({ ok: true, count: rows[0]?.n ?? 0 }, 200);
  } catch {
    return json({ ok: false, error: "Database unavailable." }, 503);
  }
}
