"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SOCIALS, CONFIG } from "../lib/site";
import { Logo } from "./Logo";
import { Button } from "./ui";
import { Brand, Close, Menu, Phone } from "./icons";

const EXTRA_LINKS = [
  {
    label: "Women's Formalwear",
    href: "/services/womens-bespoke-formalwear-bangalore",
  },
  { label: "Services", href: "/services/bespoke-suits-bangalore" },
  { label: "Journal", href: "/journal/bespoke-vs-made-to-measure" },
] as const;

/**
 * Desktop header row.
 *
 * Beside the logo and the Book Consultation button the container leaves about
 * 640px for links, so the row carries seven short labels and nothing wraps.
 * "Home" is the logo. "Services" and the full "Women's Formalwear" label stay
 * in the menu overlay and the footer, so every sitewide link is still in the
 * HTML on every page.
 */
const DESKTOP_LINKS: { label: string; href: string }[] = [
  ...NAV.filter((item) => item.href !== "#home" && item.href !== "#contact").map((item) => ({
    label: item.label,
    href: item.href,
  })),
  { label: "Women's", href: "/services/womens-bespoke-formalwear-bangalore/" },
  { label: "Journal", href: "/journal/bespoke-vs-made-to-measure/" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const pathname = usePathname();

  /**
   * Section links must stay absolute when the visitor is on another route, but on
   * the homepage a leading slash turns an in-page jump into a full document
   * navigation: the browser re-requests and re-renders the whole page before
   * scrolling to the anchor. Both navs emitted href="/#section" unconditionally,
   * so every primary-nav click on the homepage cost a full reload.
   *
   * Impact on other routes is nil: when pathname !== "/" this returns exactly the
   * same string as before. It also fails safe — if pathname were ever
   * "/index.html" the output reverts to the previous absolute form.
   */
  const sectionHref = (href: string) =>
    href.startsWith("#") ? (pathname === "/" ? href : `/${href}`) : href;

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");

  const toggleRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 28);
        const ids = [...NAV.map((n) => n.href), "#booking"];
        const mid = window.scrollY + window.innerHeight * 0.35;
        let current = "#home";
        for (const id of ids) {
          const el = document.querySelector(id);
          if (el && el.getBoundingClientRect().top + window.scrollY <= mid) {
            current = id;
          }
        }
        setActive(current);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Lock page scroll behind the open menu.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Move focus into the menu when it opens, and back to the toggle when it closes.
  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => closeRef.current?.focus(), 0);
      return () => window.clearTimeout(t);
    }
    toggleRef.current?.focus({ preventScroll: true });
  }, [open]);

  // Escape dismisses the menu, and Tab is trapped inside it while it is open.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !overlayRef.current) return;

      const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-colors",
          scrolled
            ? "border-b border-line bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-black/60 to-transparent"
        )}
      >
        <div className="mx-auto flex h-20 w-full max-w-[1240px] items-center justify-between gap-6 px-6 sm:px-8 lg:px-12">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
            {DESKTOP_LINKS.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.label}
                  href={sectionHref(item.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
                    "after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300",
                    isActive
                      ? "text-gold after:w-full"
                      : "text-body after:w-0 hover:text-bone hover:after:w-full"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center xl:flex">
            <Button href="/booking/" className="whitespace-nowrap px-5 py-3 xl:px-6">
              Book Consultation
            </Button>
          </div>

          {/* Mobile toggle — 44px minimum tap target */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center border border-gold/30 text-gold transition-colors hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold xl:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={cn(
          "fixed inset-0 z-50 flex-col bg-ink xl:hidden",
          open ? "flex" : "hidden"
        )}
      >
        <div className="flex h-20 items-center justify-between border-b border-line px-6">
          <Logo />
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid h-11 w-11 place-items-center border border-gold/30 text-gold transition-colors hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Close className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-8 py-6" aria-label="Mobile">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={sectionHref(item.href)}
              onClick={() => setOpen(false)}
              className="border-b border-line/60 py-4 font-display text-2xl text-bone transition-colors hover:text-gold sm:text-3xl"
            >
              {item.label}
            </a>
          ))}
          {EXTRA_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line/60 py-4 font-display text-2xl text-bone transition-colors hover:text-gold sm:text-3xl"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/booking/"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex min-h-[52px] items-center justify-center border border-gold px-6 font-display text-2xl text-gold transition-colors hover:bg-gold hover:text-ink sm:text-3xl"
          >
            Book Consultation
          </Link>
        </nav>

        <div className="flex flex-col gap-4 border-t border-line px-8 py-6" style={{ paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom))" }}>
          <a href={CONFIG.phoneHref} className="flex min-h-[44px] items-center gap-2 text-[15px] text-body">
            <Phone className="h-4 w-4 text-gold" /> {CONFIG.phoneDisplay}
          </a>
          <div className="flex items-center gap-3">
            {SOCIALS.map((s) => {
              const Icon = Brand[s.key];
              return (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center border border-gold/25 text-gold transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
