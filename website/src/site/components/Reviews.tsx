"use client";

import { useEffect, useState } from "react";
import { REVIEWS } from "../lib/site";
import { track } from "./Analytics";
import { Container, Eyebrow, Reveal } from "./ui";
import { Brand, Star } from "./icons";

type ReviewDTO = {
  id: number;
  authorName: string;
  rating: number;
  text: string;
  reviewDate: string | null;
  profileUrl: string;
};

type Feed = {
  ok: boolean;
  synced: boolean;
  lastSyncAt: string | null;
  reviews: ReviewDTO[];
  googleProfileUrl: string;
};

function formatDate(iso: string | null) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
}

/**
 * Genuine Google reviews only.
 *
 * Content comes from `/api/reviews`, which serves rows mirrored from the
 * Google Business Profile by the daily refresh job. Nothing here is written,
 * paraphrased or combined by us. When the mirror has never succeeded, or when
 * the feed cannot be reached, the component shows an honest link to the Google
 * profile and no review text at all — it never fabricates testimonials, never
 * shows a review count it cannot verify, and never claims a refresh date that
 * did not happen.
 */
export function Reviews() {
  const [feed, setFeed] = useState<Feed | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/reviews", { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<Feed>) : Promise.reject(new Error("bad status"))))
      .then((data) => {
        if (active) setFeed(data);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const reviews = feed?.reviews ?? [];
  const showReviews = !failed && feed?.synced === true && reviews.length > 0;
  const lastSync = formatDate(feed?.lastSyncAt ?? null);

  return (
    <section id="reviews" className="scroll-mt-24 border-t border-line bg-ink py-14 sm:py-16 md:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow>Client Reviews</Eyebrow>
          </Reveal>
          <Reveal>
            <h2 className="mt-5 font-display text-[2rem] leading-[1.08] text-bone sm:text-4xl md:text-5xl">
              What clients say on Google.
            </h2>
          </Reveal>
          {/*
            The no-fabrication guarantee is stated ONCE, here. It previously
            appeared a second time through REVIEWS.emptyMessage in the empty
            state below, so a visitor with no mirrored reviews read the same
            sentence twice in one section. The empty state now carries only the
            current status.
          */}
          <Reveal>
            <p className="mt-6 text-[15px] leading-relaxed text-mute sm:text-base">
              We publish review text here only when it has been pulled directly from our
              Google Business Profile. We never write, rewrite or combine reviews.
            </p>
          </Reveal>
        </div>

        {showReviews ? (
          <>
            <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
              {reviews.slice(0, 6).map((r) => (
                <Reveal key={r.id}>
                  <figure className="flex h-full flex-col bg-ink p-6 sm:p-7">
                    <div className="flex items-center gap-1" aria-label={`${r.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${i < r.rating ? "text-gold" : "text-line"}`}
                        />
                      ))}
                    </div>
                    <blockquote className="mt-5 flex-1 text-[14px] leading-relaxed text-body sm:text-[15px]">
                      “{r.text}”
                    </blockquote>
                    <figcaption className="mt-6 border-t border-line pt-4">
                      <p className="text-[13px] font-medium text-bone">{r.authorName}</p>
                      {r.reviewDate && (
                        <p className="mt-1 text-[12px] text-mute">
                          {formatDate(r.reviewDate) ?? r.reviewDate} · Google review
                        </p>
                      )}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 text-center text-[12px] text-mute">
              Reviews mirrored from our Google Business Profile
              {lastSync ? ` · last refreshed ${lastSync}` : ""}. Text is shown as published by
              the reviewer.
            </p>
          </>
        ) : (
          <Reveal>
            <div className="mx-auto mt-12 max-w-xl border border-line bg-ink-2 p-8 text-center sm:p-10">
              <Brand.google className="mx-auto h-7 w-7 text-gold" />
              <p className="mt-6 text-[14px] leading-relaxed text-mute sm:text-[15px]">
                {REVIEWS.emptyMessage}
              </p>
              <a
                href={REVIEWS.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("review_profile_click", {})}
                className="mt-7 inline-flex min-h-[48px] items-center justify-center border border-gold px-7 text-[13px] font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-ink"
              >
                {REVIEWS.linkLabel}
              </a>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
