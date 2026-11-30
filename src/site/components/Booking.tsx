"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CONFIG, COLLECTIONS, whatsappLink } from "../lib/site";
import { WOMENS_REQUIREMENT } from "../lib/commercial";
import { onRequirement } from "../lib/requirement";
import { WEB3FORMS_KEY } from "../lib/public-config";
import { EMAIL_PATTERN, normalisePhone } from "../lib/enquiry";
import { track } from "./Analytics";
import { Container, Eyebrow, Reveal } from "./ui";
import { Brand, Check, Phone, Mail, MapPin } from "./icons";

const REQUIREMENTS: string[] = [
  ...COLLECTIONS.map((c) => c.name),
  WOMENS_REQUIREMENT,
  "Multiple pieces / wardrobe",
  "Not sure yet — please advise",
];

const REASSURANCE = [
  "Your appointment is confirmed personally by the atelier",
  "We visit your home or office across Bengaluru",
  "No obligation — a conversation about what you’d like made",
];

const DRAFT_KEY = "aurum-enquiry-draft";
const REQUEST_TIMEOUT_MS = 12000;

const FIELD_IDS = {
  name: "bk-name",
  phone: "bk-phone",
  email: "bk-email",
  city: "bk-city",
  date: "bk-date",
  requirement: "bk-req",
  consent: "bk-consent",
} as const;

type FieldKey = keyof typeof FIELD_IDS;

const fieldCls =
  "w-full border border-line bg-ink px-4 py-3.5 text-base text-bone placeholder:text-mute/70 outline-none transition-colors focus:border-gold";
const labelCls = "mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-body";
const errorCls = "mt-1.5 text-[13px] leading-snug text-gold";

type FormState = {
  name: string;
  phone: string;
  email: string;
  city: string;
  date: string;
  requirement: string;
  consent: boolean;
};

const EMPTY: FormState = {
  name: "",
  phone: "",
  email: "",
  city: "",
  date: "",
  requirement: "",
  consent: false,
};

/**
 * What actually happened. A success state is only shown for "saved" outcomes,
 * meaning the server confirmed persistence. WhatsApp is a hand-off: the visitor
 * still has to press send there, so the copy says so.
 */
type Outcome =
  | { kind: "none" }
  | { kind: "whatsapp-saved" }
  | { kind: "whatsapp-not-saved" }
  | { kind: "whatsapp-blocked" }
  | { kind: "email-failed" };

function readDraft(): Partial<FormState> {
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? (parsed as Partial<FormState>) : {};
  } catch {
    return {};
  }
}

function writeDraft(state: FormState) {
  try {
    // Consent is never restored from a draft; the visitor must confirm it again.
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ ...state, consent: false }));
  } catch {
    /* storage unavailable (private mode): the form still works */
  }
}

function clearDraft() {
  try {
    window.sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    /* ignore */
  }
}

function withTimeout(ms: number) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), ms);
  return { signal: controller.signal, done: () => window.clearTimeout(timer) };
}



export function Booking() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [busy, setBusy] = useState<null | "whatsapp" | "email">(null);
  const [outcome, setOutcome] = useState<Outcome>({ kind: "none" });
  const [minDate, setMinDate] = useState("");
  const requirementRef = useRef<HTMLSelectElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const busyRef = useRef(false);

  // Restore the session draft, then apply deep-link parameters (city/area, requirement).
  useEffect(() => {
    const draft = readDraft();
    const params = new URLSearchParams(window.location.search);
    const city = params.get("city") || params.get("area") || "";
    const requirement = params.get("requirement") || params.get("service") || "";
    // Restoring a client-only sessionStorage draft must happen after hydration, so this one-time mount sync is intentional.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm((current) => ({
      ...current,
      name: draft.name ?? current.name,
      phone: draft.phone ?? current.phone,
      email: draft.email ?? current.email,
      date: draft.date ?? current.date,
      city: city || draft.city || current.city,
      requirement: REQUIREMENTS.includes(requirement)
        ? requirement
        : draft.requirement || current.requirement,
      consent: false,
    }));
    // Local calendar date in India, so the picker never offers yesterday.
    setMinDate(new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }));
  }, []);

  // Any collection, service or look card can pre-fill the requirement.
  useEffect(
    () =>
      onRequirement((value) => {
        if (!REQUIREMENTS.includes(value)) return;
        setOutcome({ kind: "none" });
        setForm((f) => ({ ...f, requirement: value }));
        setErrors((e) => ({ ...e, requirement: undefined }));
        window.setTimeout(() => {
          const el = requirementRef.current;
          if (!el) return;
          el.classList.add("ring-1", "ring-gold");
          window.setTimeout(() => el.classList.remove("ring-1", "ring-gold"), 1600);
        }, 700);
      }),
    [],
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    const next = { ...form, [key]: value };
    setForm(next);
    writeDraft(next);
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const e: Partial<Record<FieldKey, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!normalisePhone(form.phone)) e.phone = "Please enter a valid phone number (7 to 15 digits).";
    if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) {
      e.email = "Please enter a valid email address.";
    }
    if (!form.city.trim()) e.city = "Please enter your city or area.";
    if (!form.requirement) e.requirement = "Please choose what you would like made.";
    if (!form.consent) e.consent = "Please confirm consent so we can contact you about this enquiry.";
    setErrors(e);
    const first = (Object.keys(e)[0] ?? null) as FieldKey | null;
    if (first) document.getElementById(FIELD_IDS[first])?.focus();
    return first === null;
  }

  function buildMessage() {
    return [
      "New consultation request — Aurum Bespoke",
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${normalisePhone(form.phone) ?? form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : "",
      `City / Area: ${form.city.trim()}`,
      form.date ? `Preferred date: ${form.date}` : "Preferred date: to be confirmed",
      `Requirement: ${form.requirement}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  /** Persists the enquiry on our own endpoint. Resolves true only when the server confirms storage. */
  async function saveEnquiry(source: "whatsapp" | "email"): Promise<boolean> {
    const request = withTimeout(REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(CONFIG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        cache: "no-store",
        signal: request.signal,
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          city: form.city.trim(),
          preferredDate: form.date,
          requirement: form.requirement,
          consent: form.consent,
          company: honeypotRef.current?.value ?? "",
          source,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; stored?: boolean } | null;
      return res.ok && data?.ok === true && data?.stored === true;
    } catch {
      return false;
    } finally {
      request.done();
    }
  }

  // WhatsApp hand-off. The window is opened synchronously inside the click so
  // browsers treat it as user-initiated; storage is confirmed separately.
  async function onWhatsApp(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (busyRef.current || !validate()) return;
    busyRef.current = true;
    setBusy("whatsapp");
    setOutcome({ kind: "none" });

    const win = window.open(whatsappLink(buildMessage()), "_blank");
    if (win) {
      try {
        win.opener = null;
      } catch {
        /* cross-origin safety: ignore */
      }
    }
    track("whatsapp_click", { requirement: form.requirement });

    const saved = await saveEnquiry("whatsapp");
    busyRef.current = false;
    setBusy(null);
    if (!win) setOutcome({ kind: "whatsapp-blocked" });
    else setOutcome(saved ? { kind: "whatsapp-saved" } : { kind: "whatsapp-not-saved" });
  }

  // Email path. Success means the email provider accepted the message (success: true).
  async function onEmail() {
    if (busyRef.current || !validate()) return;
    if (!WEB3FORMS_KEY) {
      setOutcome({ kind: "email-failed" });
      return;
    }
    busyRef.current = true;
    setBusy("email");
    setOutcome({ kind: "none" });

    const request = withTimeout(REQUEST_TIMEOUT_MS);
    let delivered = false;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: request.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New consultation request — ${form.name.trim()}`,
          from_name: "Aurum Bespoke Website",
          botcheck: "",
          name: form.name.trim(),
          phone: normalisePhone(form.phone) ?? form.phone.trim(),
          email: form.email.trim() || "(not provided)",
          city: form.city.trim(),
          preferred_date: form.date || "to be confirmed",
          requirement: form.requirement,
          consent: "Yes — agreed to be contacted about this enquiry",
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
      delivered = res.ok && data?.success === true;
    } catch {
      delivered = false;
    } finally {
      request.done();
    }

    if (!delivered) {
      busyRef.current = false;
      setBusy(null);
      setOutcome({ kind: "email-failed" });
      return;
    }

    track("generate_lead", { method: "form", requirement: form.requirement });
    // The email is already delivered; the record is a secondary copy and does not block the confirmation page.
    await saveEnquiry("email");
    clearDraft();
    busyRef.current = false;
    router.push("/thank-you");
  }

  function startAgain() {
    setForm(EMPTY);
    setErrors({});
    setOutcome({ kind: "none" });
    clearDraft();
  }

  const firstName = form.name.trim().split(" ")[0];
  const describe = (key: FieldKey) => (errors[key] ? `${FIELD_IDS[key]}-err` : undefined);

  return (
    <section id="booking" className="scroll-mt-24 border-t border-line bg-ink py-14 sm:py-16 md:py-20">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <Reveal>
              <Eyebrow>Book Consultation</Eyebrow>
            </Reveal>
            <Reveal>
              <h2 className="mt-5 font-display text-[2rem] leading-[1.08] text-bone sm:text-4xl md:text-5xl">
                Book your private consultation.
              </h2>
            </Reveal>
            <Reveal>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-mute">
                Share a few details. The atelier confirms your appointment personally, usually over WhatsApp, and
                arranges a visit to your home or office.
              </p>
            </Reveal>

            <Reveal>
              <ul className="mt-9 space-y-4">
                {REASSURANCE.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-[15px] text-body">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center bg-gold/15 text-gold">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <div className="mt-10 space-y-3 border-t border-line pt-8">
                <a href={CONFIG.phoneHref} className="flex min-h-6 items-center gap-3 text-[15px] text-body transition-colors hover:text-gold">
                  <Phone className="h-4 w-4 text-gold" /> {CONFIG.phoneDisplay}
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-6 items-center gap-3 text-[15px] text-body transition-colors hover:text-gold"
                >
                  <Brand.whatsapp className="h-4 w-4 text-gold" /> Chat on WhatsApp
                </a>
                <a href={CONFIG.emailHref} className="flex min-h-6 items-center gap-3 text-[15px] text-body transition-colors hover:text-gold">
                  <Mail className="h-4 w-4 text-gold" /> {CONFIG.email}
                </a>
                <p className="flex min-h-6 items-center gap-3 text-[15px] text-body">
                  <MapPin className="h-4 w-4 text-gold" /> {CONFIG.city} · by appointment, no walk-in showroom
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="border border-line bg-ink-2 p-5 sm:p-8 md:p-10">
              <form noValidate onSubmit={onWhatsApp} className="relative" aria-label="Consultation request">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label htmlFor={FIELD_IDS.name} className={labelCls}>
                      Full name *
                    </label>
                    <input
                      id={FIELD_IDS.name}
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={describe("name")}
                      className={fieldCls}
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      autoComplete="name"
                      maxLength={120}
                    />
                    {errors.name ? (
                      <p id={`${FIELD_IDS.name}-err`} role="alert" className={errorCls}>
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor={FIELD_IDS.phone} className={labelCls}>
                      Phone / WhatsApp *
                    </label>
                    <input
                      id={FIELD_IDS.phone}
                      type="tel"
                      inputMode="tel"
                      required
                      aria-required="true"
                      aria-invalid={errors.phone ? true : undefined}
                      aria-describedby={describe("phone")}
                      className={fieldCls}
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      placeholder="+91 "
                      autoComplete="tel"
                      maxLength={40}
                    />
                    {errors.phone ? (
                      <p id={`${FIELD_IDS.phone}-err`} role="alert" className={errorCls}>
                        {errors.phone}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor={FIELD_IDS.email} className={labelCls}>
                      Email (optional)
                    </label>
                    <input
                      id={FIELD_IDS.email}
                      type="email"
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={describe("email")}
                      className={fieldCls}
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      autoComplete="email"
                      maxLength={160}
                    />
                    {errors.email ? (
                      <p id={`${FIELD_IDS.email}-err`} role="alert" className={errorCls}>
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor={FIELD_IDS.city} className={labelCls}>
                      City / Area *
                    </label>
                    <input
                      id={FIELD_IDS.city}
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={errors.city ? true : undefined}
                      aria-describedby={describe("city")}
                      className={fieldCls}
                      value={form.city}
                      onChange={(e) => update("city", e.target.value)}
                      placeholder="e.g. Koramangala, Bengaluru"
                      autoComplete="address-level2"
                      maxLength={160}
                    />
                    {errors.city ? (
                      <p id={`${FIELD_IDS.city}-err`} role="alert" className={errorCls}>
                        {errors.city}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor={FIELD_IDS.date} className={labelCls}>
                      Preferred date (optional)
                    </label>
                    <input
                      id={FIELD_IDS.date}
                      type="date"
                      min={minDate || undefined}
                      className={`${fieldCls} [color-scheme:dark]`}
                      value={form.date}
                      onChange={(e) => update("date", e.target.value)}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={FIELD_IDS.requirement} className={labelCls}>
                      Requirement *
                    </label>
                    <select
                      id={FIELD_IDS.requirement}
                      ref={requirementRef}
                      required
                      aria-required="true"
                      aria-invalid={errors.requirement ? true : undefined}
                      aria-describedby={describe("requirement")}
                      className={`${fieldCls} transition-shadow`}
                      value={form.requirement}
                      onChange={(e) => update("requirement", e.target.value)}
                    >
                      <option value="">Select a garment or service…</option>
                      {REQUIREMENTS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                    {errors.requirement ? (
                      <p id={`${FIELD_IDS.requirement}-err`} role="alert" className={errorCls}>
                        {errors.requirement}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-3">
                  <input
                    id={FIELD_IDS.consent}
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => update("consent", e.target.checked)}
                    aria-invalid={errors.consent ? true : undefined}
                    aria-describedby={describe("consent")}
                    className="mt-1 h-5 w-5 shrink-0 accent-gold"
                  />
                  <div>
                    <label htmlFor={FIELD_IDS.consent} className="text-[14px] leading-relaxed text-body">
                      I agree that Aurum Bespoke may contact me about this enquiry by WhatsApp, phone or email. Read our{" "}
                      <a href="/privacy/" className="text-gold underline underline-offset-4 hover:text-gold-2">
                        Privacy Policy
                      </a>
                      .
                    </label>
                    {errors.consent ? (
                      <p id={`${FIELD_IDS.consent}-err`} role="alert" className={errorCls}>
                        {errors.consent}
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Honeypot: hidden from people, irresistible to bots. */}
                <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="bk-company">Company</label>
                  <input
                    id="bk-company"
                    ref={honeypotRef}
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    defaultValue=""
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy !== null}
                  className="mt-7 flex min-h-14 w-full items-center justify-center gap-2.5 bg-gold px-8 py-4 text-[13px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-2 disabled:cursor-wait disabled:opacity-70"
                >
                  <Brand.whatsapp className="h-4 w-4" />
                  {busy === "whatsapp" ? "Opening WhatsApp…" : "Send via WhatsApp"}
                </button>

                <button
                  type="button"
                  onClick={onEmail}
                  disabled={busy !== null}
                  className="mt-3 flex min-h-14 w-full items-center justify-center gap-2.5 border border-gold/40 px-8 py-4 text-[13px] font-medium uppercase tracking-[0.18em] text-bone transition-colors hover:border-gold hover:text-gold disabled:cursor-wait disabled:opacity-70"
                >
                  <Mail className="h-4 w-4" />
                  {busy === "email" ? "Sending email…" : "Or send by email"}
                </button>

                <div role="status" aria-live="polite" className="mt-5 text-[14px] leading-relaxed">
                  {outcome.kind === "whatsapp-saved" && (
                    <div className="border border-gold/30 bg-ink p-4 text-body">
                      <p className="flex items-center gap-2 text-bone">
                        <Check className="h-4 w-4 text-gold" /> Your enquiry is saved{firstName ? `, ${firstName}` : ""}.
                      </p>
                      <p className="mt-2">
                        WhatsApp has opened with your details. Press send there to complete the request. The atelier
                        will confirm your appointment personally.
                      </p>
                      <button type="button" onClick={startAgain} className="mt-3 text-gold underline underline-offset-4">
                        Start a new enquiry
                      </button>
                    </div>
                  )}
                  {outcome.kind === "whatsapp-not-saved" && (
                    <div className="border border-line bg-ink p-4 text-body">
                      <p>
                        WhatsApp has opened with your details, but we could not record this enquiry on our website.
                        Please press send in WhatsApp to complete your request, or call{" "}
                        <a href={CONFIG.phoneHref} className="text-gold underline underline-offset-4">
                          {CONFIG.phoneDisplay}
                        </a>
                        .
                      </p>
                    </div>
                  )}
                  {outcome.kind === "whatsapp-blocked" && (
                    <p role="alert" className="border border-line bg-ink p-4 text-body">
                      WhatsApp did not open, possibly because your browser blocked the new window. Please allow pop-ups
                      and try again, message us on WhatsApp at {CONFIG.phoneDisplay}, or send by email.
                    </p>
                  )}
                  {outcome.kind === "email-failed" && (
                    <p role="alert" className="border border-line bg-ink p-4 text-body">
                      We could not send your email just now. Your details are still in the form. Please try again, or
                      use WhatsApp or call {CONFIG.phoneDisplay}.
                    </p>
                  )}
                </div>

                <p className="mt-4 text-center text-[13px] leading-relaxed text-mute">
                  WhatsApp opens with your details filled in. Nothing reaches us from WhatsApp until you press send.
                  Email is sent directly to the atelier. We use your details only to arrange your consultation.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
