"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Menu, MessageCircle, Phone, X } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { mainNavigation } from "@/data/navigation";
import { BrandLogo } from "./BrandLogo";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all ${
        scrolled
          ? "border-b border-border bg-surface/95 shadow-sm backdrop-blur"
          : "border-b border-border bg-surface"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-surface"
      >
        Skip to main content
      </a>

      {/* Slim White Top Bar (Desktop only) */}
      <div className="hidden border-b border-border bg-surface text-xs text-body md:block">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <span>{siteConfig.hours.display}</span>
          </p>
          <div className="flex items-center gap-5">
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
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Flat Desktop Nav — No Dropdowns */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-2 lg:flex">
          {mainNavigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "border-primary text-primary"
                    : "border-transparent text-ink hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact/"
            className="hidden h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-primary px-5 text-sm font-semibold text-surface transition hover:bg-primary-hover sm:inline-flex"
          >
            Get a Free Quote
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border text-ink hover:bg-subtle lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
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
                  className="flex h-12 items-center justify-center gap-2 rounded-xl border border-primary bg-surface px-3 text-sm font-semibold text-primary"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp px-3 text-sm font-semibold text-ink"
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
