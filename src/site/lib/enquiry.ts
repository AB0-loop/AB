/**
 * Enquiry rules shared by the browser form, the Node API route and the
 * Cloudflare Worker, so every delivery path validates and normalises identically.
 */

export const ENQUIRY_LIMITS = {
  name: 120,
  phone: 40,
  email: 160,
  city: 160,
  requirement: 160,
  date: 10,
  source: 20,
} as const;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type EnquiryField = "name" | "phone" | "email" | "city" | "date" | "requirement" | "consent";

export type Enquiry = {
  name: string;
  /** Normalised, for example +919812345678. */
  phone: string;
  email: string | null;
  city: string;
  preferredDate: string | null;
  requirement: string;
  source: "whatsapp" | "email" | "website";
};

export type EnquiryParse =
  | { ok: true; enquiry: Enquiry }
  | { ok: false; error: string; field: EnquiryField };

export function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * Normalises a phone number to "+<country code><number>".
 * Ten-digit and 0-prefixed Indian numbers receive +91. Returns null when the
 * number cannot be a valid phone number (7–15 digits).
 */
export function normalisePhone(raw: string): string | null {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return null;
  if (trimmed.startsWith("+")) return `+${digits}`;
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `+91${digits.slice(1)}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  return `+${digits}`;
}

export function parseEnquiry(body: unknown): EnquiryParse {
  const b: Record<string, unknown> =
    typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};

  const name = clean(b.name, ENQUIRY_LIMITS.name);
  const phone = normalisePhone(clean(b.phone, ENQUIRY_LIMITS.phone));
  const email = clean(b.email, ENQUIRY_LIMITS.email);
  const city = clean(b.city, ENQUIRY_LIMITS.city);
  const requirement = clean(b.requirement, ENQUIRY_LIMITS.requirement);
  const preferredDate = clean(b.preferredDate, ENQUIRY_LIMITS.date);
  const sourceRaw = clean(b.source, ENQUIRY_LIMITS.source);

  if (!name) return { ok: false, error: "Please enter your name.", field: "name" };
  if (!phone) return { ok: false, error: "Please enter a valid phone number.", field: "phone" };
  if (email && !EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "Please enter a valid email address.", field: "email" };
  }
  if (!city) return { ok: false, error: "Please enter your city or area.", field: "city" };
  if (!requirement) {
    return { ok: false, error: "Please choose what you would like made.", field: "requirement" };
  }
  if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    return { ok: false, error: "Please enter a valid preferred date.", field: "date" };
  }
  if (b.consent !== true) {
    return {
      ok: false,
      error: "Please confirm consent so we can contact you about this enquiry.",
      field: "consent",
    };
  }

  const source = sourceRaw === "whatsapp" || sourceRaw === "email" ? sourceRaw : "website";
  return {
    ok: true,
    enquiry: {
      name,
      phone,
      email: email || null,
      city,
      preferredDate: preferredDate || null,
      requirement,
      source,
    },
  };
}
