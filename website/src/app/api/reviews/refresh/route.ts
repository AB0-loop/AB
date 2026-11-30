import { db } from "@/db";
import { reviewSyncs, reviews } from "@/db/schema";
import { eq, notInArray } from "drizzle-orm";

export const dynamic = "force-dynamic";

/**
 * Daily Google review refresh.
 *
 * Uses the official Google Business Profile API (Business Information /
 * `reviews.list`), which is the only compliant way to read review data.
 * Scraping Google Maps is not done anywhere in this project.
 *
 * Required environment variables (server-side only, never bundled):
 *   GOOGLE_REFRESH_SECRET   shared secret for this endpoint
 *   GOOGLE_ACCESS_TOKEN     OAuth2 token with the
 *                           https://www.googleapis.com/auth/business.manage scope
 *   GOOGLE_LOCATION_NAME    e.g. "locations/123456789012345678901"
 *
 * If any of these are missing the endpoint reports `not_configured` and the
 * website keeps showing its honest "read reviews on Google" state. It never
 * fabricates reviews to fill the gap.
 */

const API_BASE = "https://mybusiness.googleapis.com/v4";

type GoogleReview = {
  name?: string;
  reviewer?: { displayName?: string };
  starRating?: string;
  comment?: string;
  createTime?: string;
  updateTime?: string;
};

const STAR: Record<string, number> = {
  STAR_RATING_UNSPECIFIED: 0,
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export async function POST(request: Request) {
  const secret = process.env.GOOGLE_REFRESH_SECRET;
  const token = process.env.GOOGLE_ACCESS_TOKEN;
  const locationName = process.env.GOOGLE_LOCATION_NAME;

  // Shared-secret auth: the caller must present it. No anonymous refreshes.
  const provided =
    request.headers.get("x-refresh-secret") ??
    new URL(request.url).searchParams.get("secret");
  if (!secret || provided !== secret) {
    return json({ ok: false, error: "unauthorized" }, 401);
  }

  const record = async (status: string, message: string, imported = 0) => {
    try {
      await db.insert(reviewSyncs).values({ status, message, imported });
    } catch {
      /* the response below still tells the truth about what happened */
    }
  };

  if (!token || !locationName) {
    const message =
      "Google Business Profile API is not configured (GOOGLE_ACCESS_TOKEN / GOOGLE_LOCATION_NAME missing). Reviews cannot be refreshed; the website continues to link to the Google profile and shows no review text.";
    await record("not_configured", message);
    return json({ ok: false, status: "not_configured", error: message }, 503);
  }

  let payload: { reviews?: GoogleReview[] };
  try {
    const res = await fetch(
      `${API_BASE}/${locationName}/reviews?pageSize=100`,
      { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" },
    );
    if (!res.ok) {
      const message = `Google Business Profile API returned ${res.status}. Reviews were not refreshed; previously mirrored reviews remain visible with their real last-sync date.`;
      await record("failed", message);
      return json({ ok: false, status: "failed", error: message }, 502);
    }
    payload = (await res.json()) as { reviews?: GoogleReview[] };
  } catch {
    const message =
      "Could not reach the Google Business Profile API. Reviews were not refreshed.";
    await record("failed", message);
    return json({ ok: false, status: "failed", error: message }, 502);
  }

  const incoming = payload.reviews ?? [];
  const ids: string[] = [];

  try {
    for (const r of incoming) {
      // `name` is the stable Google review identifier, e.g.
      // "locations/{id}/reviews/{reviewId}". It is what makes this idempotent.
      const id = r.name ?? "";
      const authorName = (r.reviewer?.displayName ?? "Google reviewer").slice(0, 160);
      const rating = STAR[r.starRating ?? ""] ?? 0;
      const text = (r.comment ?? "").trim();
      if (!id || rating === 0 || !text) continue; // never invent or pad a review
      ids.push(id);

      await db
        .insert(reviews)
        .values({
          googleReviewId: id.slice(0, 191),
          authorName,
          rating,
          text,
          reviewDate: (r.createTime ?? r.updateTime ?? null)?.slice(0, 40) ?? null,
          profileUrl: "https://share.google/v4mBSOxk5qlljYpMV",
          featured: 1,
        })
        .onConflictDoUpdate({
          target: reviews.googleReviewId,
          set: {
            authorName,
            rating,
            text,
            reviewDate: (r.createTime ?? r.updateTime ?? null)?.slice(0, 40) ?? null,
            updatedAt: new Date(),
          },
        });
    }

    // Remove reviews that Google has since deleted, so the site cannot show
    // a review that no longer exists on the profile.
    if (ids.length > 0) {
      await db.delete(reviews).where(notInArray(reviews.googleReviewId, ids));
    } else {
      await db.delete(reviews);
    }

    await record("success", "Refreshed from Google Business Profile API.", ids.length);
    return json({ ok: true, status: "success", imported: ids.length }, 200);
  } catch (err) {
    const message = `Database error while storing reviews: ${
      err instanceof Error ? err.message : "unknown"
    }`;
    await record("failed", message);
    return json({ ok: false, status: "failed", error: message }, 500);
  }
}

/** Convenience: report the real state of the mirror without changing it. */
export async function GET() {
  const rows = await db
    .select({ id: reviews.id })
    .from(reviews)
    .where(eq(reviews.featured, 1))
    .limit(1)
    .catch(() => [] as { id: number }[]);
  return json({ ok: true, configured: Boolean(process.env.GOOGLE_ACCESS_TOKEN), hasReviews: rows.length > 0 });
}
