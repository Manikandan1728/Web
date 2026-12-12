"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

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
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-md transition hover:bg-mist hover:text-primary"
        >
          <ArrowUp className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}

      {!isContactPage && (
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Classic Fogg Equipments"
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-ink shadow-lg transition hover:brightness-95 md:h-12 md:w-auto md:gap-2 md:px-4 md:text-sm md:font-semibold"
        >
          <MessageCircle className="h-6 w-6 md:h-5 md:w-5" strokeWidth={1.9} aria-hidden="true" />
          <span className="hidden md:inline">WhatsApp</span>
        </a>
      )}
    </div>
  );
}
