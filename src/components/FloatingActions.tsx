"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, FileText, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function FloatingActions() {
  const pathname = usePathname();
  const [showScrollTop, setShowScrollTop] = useState(false);

  const isContactPage = pathname?.startsWith("/contact");

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop Floating Actions (hidden on mobile — mobile uses sticky bottom bar) */}
      <div className="fixed bottom-6 right-6 z-30 hidden flex-col items-end gap-3 md:flex">
        {showScrollTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-md transition hover:bg-mist hover:text-primary active:scale-95"
          >
            <ArrowUp className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}

        {!isContactPage && (
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat on WhatsApp with ${siteConfig.shortName}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-semibold text-ink shadow-lg transition hover:-translate-y-0.5 hover:brightness-95 active:translate-y-0"
          >
            <MessageCircle className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        )}
      </div>

      {/* Mobile Sticky Bottom Action Bar (Call, WhatsApp, Quote) */}
      <nav
        aria-label="Quick Contact Actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 px-2 py-2 shadow-[0_-4px_16px_rgba(11,37,69,0.08)] backdrop-blur md:hidden"
      >
        <div className="grid grid-cols-3 gap-1.5">
          <a
            href={siteConfig.phones[0].href}
            className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-primary bg-surface px-1.5 text-xs font-semibold text-primary transition active:scale-[0.98]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
            <span>Call</span>
          </a>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-whatsapp px-1.5 text-xs font-semibold text-ink transition active:scale-[0.98]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <Link
            href="/contact/"
            className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-primary px-1.5 text-xs font-semibold text-surface transition active:scale-[0.98]"
          >
            <FileText className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
            <span>Quote</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
