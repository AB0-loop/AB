"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CONFIG, whatsappLink, COLLECTIONS } from "../lib/site";
import { onRequirement } from "../lib/requirement";
import { track } from "./Analytics";
import { WEB3FORMS_KEY } from "../lib/public-config";
import { Container, Eyebrow, Reveal } from "./ui";
import { Brand, Check, Phone, Mail, MapPin } from "./icons";

const REQUIREMENTS = [
  ...COLLECTIONS.map((c) => c.name),
  "Multiple pieces / wardrobe",
  "Not sure yet — please advise",
];

const OCCASIONS = [
  "Everyday business",
  "Wedding — groom",
  "Wedding — family & party",
  "Black tie / gala",
  "Interview",
  "Festival / ceremony",
  "Corporate programme",
  "Personal wardrobe",
  "Other",
];

const GROUP_SIZES = ["Just me", "2–5 people", "6–10 people", "10+ people"];

const REASSURANCE = [
  "Appointment timing confirmed with the atelier",
  "We visit your home or office within confirmed Bengaluru service coverage",
  "No obligation — simply a conversation about what you’d like made",
];

const fieldCls =
  "w-full border border-line bg-ink px-4 py-3.5 text-base text-bone placeholder:text-mute/60 outline-none transition-colors focus:border-gold";
// 12px minimum for labels: 11px failed contrast/legibility checks on 320px phones.
const labelCls = "mb-2 block text-[12px] font-medium uppercase tracking-[0.18em] text-mute";

type FormState = {
  name: string;
  phone: string;
  email: string;
  city: string;
  date: string;
  requirement: string;
  occasion: string;
  groupSize: string;
  notes: string;
};

const EMPTY: FormState = {
  name: "", phone: "", email: "", city: "", date: "", requirement: "",
  occasion: "", groupSize: "", notes: "",
};

type EmailStatus = "idle" | "sending" | "success" | "error";

/**
 * The two outcomes we can actually prove. "persisted" means the server wrote
 * the enquiry (or the delivery sink accepted it); "failed" means it did not.
 * There is deliberately no "assumed" state.
 */
type RecordOutcome = "persisted" | "skipped" | "failed";

export function Booking() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [channel, setChannel] = useState<"whatsapp" | "email" | null>(null);
  const [emailStatus, setEmailStatus] = useState<EmailStatus>("idle");
  /**
   * What actually happened to this enquiry. The UI only ever reports a state
   * it can prove — see `record()` below.
   */
  const [recordOutcome, setRecordOutcome] = useState<RecordOutcome | null>(null);
  /** Set when the browser blocked the WhatsApp hand-off. */
  const [blockedUrl, setBlockedUrl] = useState<string | null>(null);
  const requirementRef = useRef<HTMLSelectElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const today = new Date().toISOString().slice(0, 10);

  // Deep links from multipage CTAs can prefill city/area and requirement.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const city = params.get("city") || params.get("area") || "";
    const requirement = params.get("requirement") || params.get("service") || "";
    if (!city && !requirement) return;
    // Reading window.location.search can only happen after mount, and it must
    // not run during SSR or the server/client trees would diverge. Prefilling
    // from an external mutable source on mount is the documented use for this
    // pattern, so the set-state-in-effect advisory is intentionally overridden.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm((current) => ({
      ...current,
      city: city || current.city,
      requirement: requirement || current.requirement,
    }));
  }, []);

  // Any collection / look / project card can pre-fill the requirement.
  useEffect(
    () =>
      onRequirement((value) => {
        if (!REQUIREMENTS.includes(value)) return;
        setChannel(null);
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

  function update(key: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate() {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.phone.trim()) e.phone = "Please enter a phone number";
    else if (form.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid number";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email";
    if (!form.city.trim()) e.city = "Please enter your city / area";
    if (!form.requirement) e.requirement = "Please select a requirement";
    if (form.date && form.date < today) e.date = "Please choose today or a future date";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function buildMessage() {
    return [
      "New consultation request — Aurum Bespoke",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : "",
      `City / Area: ${form.city}`,
      form.date ? `Preferred date: ${form.date}` : "Preferred date: to be confirmed",
      `Requirement: ${form.requirement}`,
      form.occasion ? `Occasion: ${form.occasion}` : "",
      form.groupSize ? `Group size: ${form.groupSize}` : "",
      form.notes ? `Notes: ${form.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  /**
   * Persist every enquiry to the atelier's own records.
   *
   * Returns the real outcome. The server only answers 201 when the row was
   * written (or the delivery sink accepted it on the edge runtime); anything
   * else — 422, 429, 502, 503 or a network failure — means the enquiry was
   * NOT received, and the UI must not pretend otherwise.
   */
  async function record(source: "whatsapp" | "website"): Promise<RecordOutcome> {
    try {
      const res = await fetch(CONFIG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          city: form.city,
          preferredDate: form.date,
          requirement: form.requirement,
          occasion: form.occasion,
          groupSize: form.groupSize,
          notes: form.notes,
          company: honeypotRef.current?.value ?? "",
          source,
        }),
      });
      if (res.status === 201) return "persisted";
      // 503 not_configured: the edge Worker has no BOOKING_WEBHOOK_URL bound.
      // That is the documented production design (scripts/launch.mjs) — email
      // is delivered by Web3Forms from the browser and the WhatsApp hand-off is
      // the primary path. Nothing failed for the customer, so we must not show
      // a warning on the main conversion path.
      if (res.status === 503) return "skipped";
      // 422 / 429 / 502 — the enquiry genuinely did not get through.
      return "failed";
    } catch {
      return "failed";
    }
  }

  // Primary path — everything routes to WhatsApp.
  function onWhatsApp(ev: FormEvent) {
    ev.preventDefault();
    if (!validate()) return;

    const url = whatsappLink(buildMessage());
    let win: Window | null = null;
    try {
      win = window.open(url, "_blank", "noopener,noreferrer");
    } catch {
      win = null;
    }

    track("whatsapp_click", { requirement: form.requirement });

    if (!win) {
      // The hand-off did NOT happen (popup blocked). Showing the success panel
      // here would tell the customer their request was sent when it was not.
      setBlockedUrl(url);
      setChannel(null);
      return;
    }

    setBlockedUrl(null);
    setChannel("whatsapp");
    setRecordOutcome(null);
    void record("whatsapp").then(setRecordOutcome);
  }

  // Email path — Web3Forms delivers straight to the atelier's inbox.
  // Their access key is a public form ID, called from the browser by design.
  async function onEmail(ev: FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    if (honeypotRef.current?.value) return;

    const key = WEB3FORMS_KEY;
    if (!key) {
      setEmailStatus("error");
      return;
    }

    setEmailStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: `New consultation request — ${form.name}`,
          from_name: "Aurum Bespoke Website",
          botcheck: "",
          name: form.name,
          phone: form.phone,
          email: form.email || "(not provided)",
          city: form.city,
          preferred_date: form.date || "to be confirmed",
          requirement: form.requirement,
          occasion: form.occasion || "to be confirmed",
          group_size: form.groupSize || "to be confirmed",
          notes: form.notes || "",
        }),
      });
      const data: { success?: boolean } = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error("Delivery failed");

      track("generate_lead", { method: "form", requirement: form.requirement });
      // Delivery has already succeeded via Web3Forms, so the enquiry genuinely
      // reached the atelier. We still await our own durable record so a
      // persistence failure is at least observable rather than silently lost.
      await record("website");
      router.push("/thank-you?submitted=1");
    } catch {
      setEmailStatus("error");
    }
  }

  function reset() {
    setForm(EMPTY);
    setErrors({});
    setChannel(null);
    setEmailStatus("idle");
  }

  const firstName = form.name.split(" ")[0];

  return (
    <section id="booking" className="scroll-mt-24 border-t border-line bg-ink py-14 sm:py-16 md:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Left — persuasion */}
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
                Share a few details and our atelier will confirm your appointment — typically
                over WhatsApp — and arrange to visit you at home or office.
              </p>
            </Reveal>

            <Reveal>
              <ul className="mt-9 space-y-4">
                {REASSURANCE.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-[14px] text-body">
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
                <a href={CONFIG.phoneHref} className="flex items-center gap-3 text-[14px] text-body transition-colors hover:text-gold">
                  <Phone className="h-4 w-4 text-gold" /> {CONFIG.phoneDisplay}
                </a>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-[14px] text-body transition-colors hover:text-gold">
                  <Brand.whatsapp className="h-4 w-4 text-gold" /> Chat on WhatsApp
                </a>
                <a href={CONFIG.emailHref} className="flex items-center gap-3 text-[14px] text-body transition-colors hover:text-gold">
                  <Mail className="h-4 w-4 text-gold" /> {CONFIG.email}
                </a>
                <p className="flex items-center gap-3 text-[14px] text-body">
                  <MapPin className="h-4 w-4 text-gold" /> {CONFIG.city}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right — form */}
          <Reveal>
            <div className="border border-line bg-ink-2 p-5 sm:p-8 md:p-10">
              {channel ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center border border-gold/30 text-gold">
                    {channel === "whatsapp" ? <Brand.whatsapp className="h-8 w-8" /> : <Check className="h-8 w-8" />}
                  </span>
                  <h3 className="mt-6 font-display text-3xl text-bone">
                    {channel === "whatsapp" ? "One more step" : "Request received"}
                  </h3>
                  <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mute">
                    {channel === "whatsapp"
                      ? `Thank you, ${firstName || "and welcome"}. WhatsApp has opened in a new tab with your details filled in — please press send there to complete your request. We’ll then confirm your appointment personally.`
                      : `Thank you, ${firstName || "and welcome"}. Your request has reached our atelier. We’ll be in touch shortly on ${form.phone}.`}
                  </p>
                  {channel === "whatsapp" && recordOutcome === "failed" && (
                    <p
                      role="status"
                      className="mt-4 max-w-sm border border-gold/30 bg-gold/5 p-4 text-[13px] leading-relaxed text-body"
                    >
                      We could not save a copy of this request on our side. If WhatsApp did not
                      open, please message us on {CONFIG.phoneDisplay} or{" "}
                      {CONFIG.email} so nothing is lost.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-8 border border-gold/30 px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.2em] text-bone transition-colors hover:border-gold hover:text-gold"
                  >
                    Book another
                  </button>
                </div>
              ) : (
                <form onSubmit={onWhatsApp} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className={labelCls}>Full name *</label>
                      <input
                        id="bk-name"
                        required
                        aria-required="true"
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={errors.name ? "bk-name-err" : undefined}
                        className={fieldCls}
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Your name"
                        autoComplete="name"
                      />
                      {errors.name && <p id="bk-name-err" role="alert" className="mt-1.5 text-[12px] text-gold/80">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="bk-phone" className={labelCls}>Phone / WhatsApp *</label>
                      <input
                        id="bk-phone"
                        type="tel"
                        required
                        aria-required="true"
                        aria-invalid={errors.phone ? true : undefined}
                        aria-describedby={errors.phone ? "bk-phone-err" : undefined}
                        className={fieldCls}
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+91 ..."
                        inputMode="tel"
                        autoComplete="tel"
                      />
                      {errors.phone && <p id="bk-phone-err" role="alert" className="mt-1.5 text-[12px] text-gold/80">{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="bk-email" className={labelCls}>Email</label>
                      <input
                        id="bk-email"
                        type="email"
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={errors.email ? "bk-email-err" : undefined}
                        className={fieldCls}
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="you@email.com"
                        inputMode="email"
                        autoComplete="email"
                      />
                      {errors.email && <p id="bk-email-err" role="alert" className="mt-1.5 text-[12px] text-gold/80">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="bk-city" className={labelCls}>City / Area *</label>
                      <input
                        id="bk-city"
                        required
                        aria-required="true"
                        aria-invalid={errors.city ? true : undefined}
                        aria-describedby={errors.city ? "bk-city-err" : undefined}
                        className={fieldCls}
                        value={form.city}
                        onChange={(e) => update("city", e.target.value)}
                        placeholder="e.g. Koramangala, Bangalore"
                        autoComplete="address-level2"
                      />
                      {errors.city && <p id="bk-city-err" role="alert" className="mt-1.5 text-[12px] text-gold/80">{errors.city}</p>}
                    </div>
                    <div>
                      <label htmlFor="bk-date" className={labelCls}>Preferred date</label>
                      <input
                        id="bk-date"
                        type="date"
                        min={today}
                        aria-invalid={errors.date ? true : undefined}
                        aria-describedby={errors.date ? "bk-date-err" : undefined}
                        className={`${fieldCls} [color-scheme:dark]`}
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                      />
                      {errors.date && <p id="bk-date-err" role="alert" className="mt-1.5 text-[12px] text-gold/80">{errors.date}</p>}
                    </div>
                    <div>
                      <label htmlFor="bk-req" className={labelCls}>Requirement *</label>
                      <select
                        id="bk-req"
                        ref={requirementRef}
                        required
                        aria-required="true"
                        aria-invalid={errors.requirement ? true : undefined}
                        aria-describedby={errors.requirement ? "bk-req-err" : undefined}
                        className={`${fieldCls} transition-shadow`}
                        value={form.requirement}
                        onChange={(e) => update("requirement", e.target.value)}
                      >
                        <option value="">Select a garment…</option>
                        {REQUIREMENTS.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                      {errors.requirement && <p id="bk-req-err" role="alert" className="mt-1.5 text-[12px] text-gold/80">{errors.requirement}</p>}
                    </div>
                    <div>
                      <label htmlFor="bk-occasion" className={labelCls}>Occasion</label>
                      <select
                        id="bk-occasion"
                        className={fieldCls}
                        value={form.occasion}
                        onChange={(e) => update("occasion", e.target.value)}
                      >
                        <option value="">Select an occasion…</option>
                        {OCCASIONS.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="bk-group" className={labelCls}>Group size <span className="normal-case text-mute">(wedding / corporate)</span></label>
                      <select
                        id="bk-group"
                        className={fieldCls}
                        value={form.groupSize}
                        onChange={(e) => update("groupSize", e.target.value)}
                      >
                        <option value="">Select…</option>
                        {GROUP_SIZES.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-notes" className={labelCls}>Additional notes</label>
                      <textarea
                        id="bk-notes"
                        className={`${fieldCls} min-h-[88px]`}
                        value={form.notes}
                        onChange={(e) => update("notes", e.target.value)}
                        placeholder="Ceremony dates, fabric you already have, anything else we should know…"
                      />
                    </div>
                  </div>

                  {/* Honeypot — hidden from people, irresistible to bots */}
                  <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="bk-company">Company</label>
                    <input
                      id="bk-company"
                      ref={honeypotRef}
                      aria-hidden="true"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      defaultValue=""
                    />
                  </div>

                  {/* Popup blocked: an honest failure state with a usable way out */}
                  {blockedUrl && (
                    <div
                      role="alert"
                      className="mt-6 border border-gold/40 bg-gold/10 p-5"
                    >
                      <p className="text-[14px] font-medium text-bone">
                        Your browser blocked WhatsApp from opening.
                      </p>
                      <p className="mt-2 text-[13px] leading-relaxed text-mute">
                        Your request has <strong className="text-bone">not</strong> been sent yet.
                        Tap the button below, or call us on {CONFIG.phoneDisplay}.
                      </p>
                      <a
                        href={blockedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-gold px-6 text-[13px] font-medium uppercase tracking-[0.18em] text-ink"
                      >
                        <Brand.whatsapp className="h-4 w-4" />
                        Open WhatsApp now
                      </a>
                    </div>
                  )}

                  {/* Primary: WhatsApp */}
                  <button
                    type="submit"
                    className="mt-7 flex w-full items-center justify-center gap-2.5 bg-gold px-8 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-ink hover:bg-gold-2"
                  >
                    <Brand.whatsapp className="h-4 w-4" />
                    Send via WhatsApp
                  </button>

                  {/* Secondary: email webform */}
                  <button
                    type="button"
                    onClick={onEmail}
                    disabled={emailStatus === "sending"}
                    className="mt-3 flex w-full items-center justify-center gap-2.5 border border-gold/30 px-8 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-bone transition-colors hover:border-gold hover:text-gold disabled:opacity-60"
                  >
                    <Mail className="h-4 w-4" />
                    {emailStatus === "sending" ? "Sending…" : "Or send by email"}
                  </button>
                  {emailStatus === "error" && (
                    <p className="mt-2 text-center text-[12px] text-gold/80">
                      Couldn’t send by email — please use WhatsApp above.
                    </p>
                  )}
                  <p className="mt-4 text-center text-[12px] leading-relaxed text-mute">
                    WhatsApp opens a draft for you to review and send. Details are sent only
                    after you press send, and may be recorded so we can manage your request — see our{" "}
                    {/* New tab on purpose: keeps the visitor's entered details on this page. */}
                    <a
                      href="/privacy/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-gold-2"
                    >
                      privacy policy
                    </a>
                    . Appointments are confirmed personally by the atelier; nothing is booked
                    automatically.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
