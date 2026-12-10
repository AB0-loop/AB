import { CONFIG, whatsappLink } from "../lib/site";

/**
 * A short, deliberate invitation to talk. The site gives the essentials; the
 * details that depend on the person — cloth, construction, finishing, fit,
 * occasion and timing — are better settled in conversation.
 */
const TOPICS = [
  "Fabric selection",
  "Construction & finishing",
  "Personalisation",
  "Fit & styling",
  "Occasion requirements",
  "Timelines",
] as const;

export function AskAbout({
  subject = "my garment",
  className = "",
}: {
  subject?: string;
  className?: string;
}) {
  return (
    <aside
      aria-labelledby="ask-about-title"
      className={`border border-gold/25 bg-ink-2 p-6 sm:p-8 ${className}`}
    >
      <p className="text-[12px] uppercase tracking-[0.25em] text-gold">Speak to the atelier</p>
      <h2 id="ask-about-title" className="mt-3 font-display text-2xl leading-tight text-bone sm:text-3xl">
        Every commission begins with a conversation.
      </h2>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-mute">
        Tell us what you have in mind and we will take it from there, in person.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2.5">
        {TOPICS.map((topic) => (
          <li key={topic}>
            <a
              href={whatsappLink(`Hello Aurum Bespoke, I'd like to ask about ${topic.toLowerCase()} for ${subject}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center border border-line px-4 text-[12px] uppercase tracking-[0.14em] text-body transition-colors hover:border-gold hover:text-gold"
            >
              {topic}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[13px] text-mute">
        WhatsApp {CONFIG.phoneDisplay} · {CONFIG.email}
      </p>
    </aside>
  );
}
