import {
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";

/**
 * Consultation requests submitted through the booking form.
 *
 * This table is the durable record of an enquiry. A row existing here is the
 * only thing that lets us tell a customer their request was received.
 */
export const bookings = pgTable(
  "bookings",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    phone: varchar("phone", { length: 40 }).notNull(),
    email: varchar("email", { length: 160 }),
    city: varchar("city", { length: 160 }).notNull(),
    preferredDate: varchar("preferred_date", { length: 40 }),
    requirement: varchar("requirement", { length: 160 }).notNull(),
    occasion: varchar("occasion", { length: 80 }),
    groupSize: varchar("group_size", { length: 40 }),
    notes: text("notes"),
    source: varchar("source", { length: 40 }).default("website").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("bookings_created_at_idx").on(table.createdAt), index("bookings_phone_idx").on(table.phone)],
);

/**
 * Genuine Google reviews, mirrored from the Google Business Profile by the
 * daily refresh job (`/api/reviews/refresh`).
 *
 * `googleReviewId` is unique so a refresh can never create a duplicate, and
 * rows missing from the latest API response are removed so deleted or edited
 * reviews disappear from the site. Review text is stored verbatim — it is
 * never rewritten, paraphrased or combined.
 */
export const reviews = pgTable(
  "reviews",
  {
    id: serial("id").primaryKey(),
    googleReviewId: varchar("google_review_id", { length: 191 }).notNull(),
    authorName: varchar("author_name", { length: 160 }).notNull(),
    rating: integer("rating").notNull(),
    text: text("text").notNull(),
    /** ISO date as published by Google, where available. */
    reviewDate: varchar("review_date", { length: 40 }),
    profileUrl: varchar("profile_url", { length: 500 }).notNull(),
    /** Set by the owner in the database; only featured reviews render. */
    featured: integer("featured").default(0).notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex("reviews_google_review_id_uidx").on(table.googleReviewId)],
);

/** One row per refresh attempt, so the site can state its real freshness. */
export const reviewSyncs = pgTable("review_syncs", {
  id: serial("id").primaryKey(),
  status: varchar("status", { length: 20 }).notNull(),
  message: varchar("message", { length: 500 }),
  imported: integer("imported").default(0).notNull(),
  ranAt: timestamp("ran_at", { withTimezone: true }).defaultNow().notNull(),
});

export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
export type Review = typeof reviews.$inferSelect;
export type NewReview = typeof reviews.$inferInsert;
export type ReviewSync = typeof reviewSyncs.$inferSelect;
