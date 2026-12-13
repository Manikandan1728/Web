import Link from "next/link";
import { ArrowRight, Calculator, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

interface CtaBandProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  showCalculator?: boolean;
  showWhatsapp?: boolean;
  whatsappMessage?: string;
}

export function CtaBand({
  eyebrow = "READY TO SAVE POWER",
  heading = "Looking for the Right Industrial Solution?",
  description = "Schedule an engineering survey or request a tailored quotation from our Coimbatore team.",
  primaryLabel = "Request a Quote",
  primaryHref = "/contact/",
  showCalculator = false,
  showWhatsapp = false,
  whatsappMessage,
}: CtaBandProps) {
  return (
    <section className="border-t border-border bg-mist py-16 lg:py-24">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-3 text-base text-body">{description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={primaryHref}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:bg-primary-hover"
          >
            <span>{primaryLabel}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>

          {showCalculator ? (
            <Link
              href="/humidification/#estimator"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-primary bg-surface px-5 text-sm font-semibold text-primary transition hover:bg-subtle"
            >
              <Calculator className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Estimate Power Savings</span>
            </Link>
          ) : (
            <a
              href={siteConfig.phones[0].href}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-primary bg-surface px-5 text-sm font-semibold text-primary transition hover:bg-subtle"
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Call {siteConfig.phones[0].short}</span>
            </a>
          )}
          {showWhatsapp && (
            <a
              href={buildWhatsAppUrl(
                whatsappMessage || "Hi, I would like to discuss an industrial humidification or RO solution."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 text-sm font-semibold text-ink transition hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
