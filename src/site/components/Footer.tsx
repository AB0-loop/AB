import Link from "next/link";
import { CONFIG, SOCIALS, SITE_SECTIONS, FOOTER_AREAS, FOOTER_GUIDES, FOOTER_SERVICES } from "../lib/site";
import { Logo } from "./Logo";
import { Container } from "./ui";
import { Brand, Phone, Mail, MapPin } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-mute">
              Appointment-only bespoke menswear — handcrafted in our atelier and delivered
              with the discretion of a private consultation, across Bangalore.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((s) => {
                const Icon = Brand[s.key];
                return (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center border border-gold/25 text-gold hover:border-gold hover:bg-gold hover:text-ink"
                  >
                    <Icon className="h-[17px] w-[17px]" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Explore</h3>
            <ul className="mt-5 space-y-3">
              {SITE_SECTIONS.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="inline-block min-h-6 leading-6 text-[14px] text-body transition-colors hover:text-gold">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/about" className="inline-block min-h-6 leading-6 text-[14px] text-body transition-colors hover:text-gold">
                  About the atelier
                </Link>
              </li>
              <li>
                <Link href="/booking" className="inline-block min-h-6 leading-6 text-[14px] text-body transition-colors hover:text-gold">
                  Book consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Services</h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block min-h-6 leading-6 text-[14px] text-body transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas & guides */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Areas & guides</h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_AREAS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block min-h-6 leading-6 text-[14px] text-body transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
              {FOOTER_GUIDES.slice(0, 2).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block min-h-6 leading-6 text-[14px] text-body transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Contact</h3>
            <ul className="mt-5 space-y-4 text-[14px]">
              <li>
                <a href={CONFIG.phoneHref} className="inline-block min-h-6 leading-6 flex items-center gap-3 text-body transition-colors hover:text-gold">
                  <Phone className="h-4 w-4 shrink-0 text-gold" /> {CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={CONFIG.emailHref} className="inline-block min-h-6 leading-6 flex items-center gap-3 text-body transition-colors hover:text-gold">
                  <Mail className="h-4 w-4 shrink-0 text-gold" /> {CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-body">
                <MapPin className="h-4 w-4 shrink-0 text-gold" /> {CONFIG.city}
              </li>
              <li>
                <Link
                  href="/contact"
                  className="mt-1 inline-block border border-gold/30 px-4 py-2 text-[12px] uppercase tracking-[0.18em] text-gold transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                >
                  Contact page
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 gold-rule" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-[12px] text-mute sm:flex-row sm:text-left">
          <p>
            © {year} {CONFIG.brand}. All rights reserved. ·{" "}
            <a href="/privacy" className="inline-block min-h-6 leading-6 transition-colors hover:text-gold">
              Privacy
            </a>{" "}
            · Founded by{" "}
            <span className="text-body">{CONFIG.founder}</span> &amp;{" "}
            <span className="text-body">{CONFIG.coFounder}</span>
          </p>
          <p className="tracking-wide">
            {CONFIG.tagline} · Crafted in Bengaluru
          </p>
        </div>
      </Container>
    </footer>
  );
}
