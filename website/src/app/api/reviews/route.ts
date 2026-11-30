import { db } from "@/db";
import { reviewSyncs, reviews } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export type ReviewDTO = {
  id: number;
  authorName: string;
  rating: number;
  text: string;
  reviewDate: string | null;
  profileUrl: string;
};

export type ReviewsResponse = {
  ok: boolean;
  /** True only when the mirror has been refreshed successfully at least once. */
  synced: boolean;
  lastSyncAt: string | null;
  lastSyncStatus: string | null;
  reviews: ReviewDTO[];
  googleProfileUrl: string;
  error?: string;
};

const GOOGLE_PROFILE_URL = "https://share.google/v4mBSOxk5qlljYpMV";

/**
 * Public review feed.
 *
 * Returns ONLY reviews that have been mirrored from the Google Business
 * Profile. If the mirror has never succeeded it returns an empty list and
 * `synced: false` so the UI can say so honestly instead of showing placeholder
 * testimonials or a stale "last refreshed" date.
 */
export async function GET() {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-Robots-Tag": "noindex, nofollow",
    "Cache-Control": "no-store, max-age=0",
  };

  try {
    const rows = await db
      .select({
        id: reviews.id,
        authorName: reviews.authorName,
        rating: reviews.rating,
        text: reviews.text,
        reviewDate: reviews.reviewDate,
        profileUrl: reviews.profileUrl,
        featured: reviews.featured,
      })
      .from(reviews)
      .orderBy(desc(reviews.featured), desc(reviews.reviewDate), reviews.id)
      .limit(24);

    const sync = await db
      .select({ status: reviewSyncs.status, ranAt: reviewSyncs.ranAt })
      .from(reviewSyncs)
      .orderBy(desc(reviewSyncs.ranAt))
      .limit(1);

    const last = sync[0];

    const body: ReviewsResponse = {
      ok: true,
      synced: Boolean(last && last.status === "success"),
      lastSyncAt: last?.ranAt ? last.ranAt.toISOString() : null,
      lastSyncStatus: last?.status ?? null,
      reviews: rows.map((r) => ({
        id: r.id,
        authorName: r.authorName,
        rating: r.rating,
        text: r.text,
        reviewDate: r.reviewDate,
        profileUrl: r.profileUrl,
      })),
      googleProfileUrl: GOOGLE_PROFILE_URL,
    };

    return new Response(JSON.stringify(body), { status: 200, headers });
  } catch {
    // Never fail the page: report that reviews are unavailable rather than
    // inventing content or pretending the feed is fresh.
    const body: ReviewsResponse = {
      ok: false,
      synced: false,
      lastSyncAt: null,
      lastSyncStatus: null,
      reviews: [],
      googleProfileUrl: GOOGLE_PROFILE_URL,
      error: "Review feed unavailable.",
    };
    return new Response(JSON.stringify(body), { status: 200, headers });
  }
}

/** AggregateRating is only ever emitted from real mirrored rows. */
export async function GET_AGGREGATE() {
  const row = await db
    .select({ count: sql<number>`count(*)::int`, avg: sql<number>`avg(${reviews.rating})::float` })
    .from(reviews)
    .where(eq(reviews.featured, 1))
    .limit(1);
  return row[0] ?? { count: 0, avg: 0 };
}
