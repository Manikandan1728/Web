"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { mainNavigation } from "@/data/navigation";
import { BrandLogo } from "./BrandLogo";

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const isHome = pathname === "/" || pathname === "";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0;
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Keep --header-h exact at every viewport width
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const updateHeaderHeight = () => {
      const h = Math.ceil(el.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty("--header-h", `${h}px`);
      }
    };

    updateHeaderHeight();
    const ro = new ResizeObserver(updateHeaderHeight);
    ro.observe(el);
    window.addEventListener("resize", updateHeaderHeight, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, [mobileOpen, pathname]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname?.startsWith(href);
  };

  // Home may sit transparently over the hero at scroll 0; all inner pages keep a solid sticky white header in flow.
  const headerClassName = isHome
    ? `fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "border-b border-border bg-surface/95 shadow-sm backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`
    : `sticky top-0 z-40 border-b border-border bg-surface transition-shadow duration-200 ${
        scrolled ? "shadow-sm" : ""
      }`;

  return (
    <header ref={headerRef} className={headerClassName}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-surface"
      >
        Skip to main content
      </a>

      {/* Slim Top Bar (Desktop / Tablet md+) */}
      <div
        className={`hidden text-xs text-body transition-colors md:block ${
          !isHome || scrolled || mobileOpen
            ? "border-b border-border bg-surface"
            : "border-b border-border/50 bg-surface/85 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <p className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
              <span>{siteConfig.hours.display}</span>
            </p>
            <span className="hidden text-border xl:inline" aria-hidden="true">
              |
            </span>
            <p
              title={siteConfig.address.full}
              className="hidden items-center gap-1.5 xl:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
              <span>
                {siteConfig.address.line1}, Peelamedu, {siteConfig.address.city} -{" "}
                {siteConfig.address.postalCode}
              </span>
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            {siteConfig.phones.map((phone) => (
              <a
                key={phone.display}
                href={phone.href}
                className="inline-flex items-center gap-1.5 font-medium text-ink transition hover:text-primary"
              >
                <Phone className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
                <span>{phone.display}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Flat Desktop Nav (single row >= 1024px) */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 xl:gap-2 lg:flex">
          {mainNavigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap px-2.5 py-2 text-sm font-medium transition xl:px-3.5 ${
                  active
                    ? "text-primary after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary xl:after:inset-x-3.5"
                    : "text-ink hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile/Tablet Hamburger (<= 1023px) */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/contact/"
            className="hidden h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-primary px-4 text-sm font-semibold text-surface transition hover:-translate-y-0.5 hover:bg-primary-hover active:translate-y-0 lg:inline-flex xl:h-12 xl:px-5"
          >
            Get a Free Quote
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-ink hover:bg-subtle lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2.5px] w-full bg-transparent"
      >
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-accent transition-[width] duration-75"
        />
      </div>

      {/* Mobile / Tablet Drawer (<= 1023px) */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-border bg-surface lg:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto max-h-[82vh] max-w-[1200px] space-y-1 overflow-y-auto px-4 py-4"
          >
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center rounded-xl px-3 py-2 text-base font-medium ${
                  isActive(item.href)
                    ? "bg-mist font-semibold text-primary"
                    : "text-ink hover:bg-subtle"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="space-y-3 border-t border-border pt-4">
              <Link
                href="/contact/"
                onClick={() => setMobileOpen(false)}
                className="flex h-12 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-surface hover:bg-primary-hover"
              >
                Get a Free Quote
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.phones[0].href}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl border border-primary bg-surface text-sm font-semibold text-primary"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp text-sm font-semibold text-ink"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
