import { Suspense } from "react";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactFormClient } from "@/components/ContactFormClient";
import { CopyButton } from "@/components/CopyButton";
import { JsonLd } from "@/components/JsonLd";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact Classic Fogg & Aircool Systems in Peelamedu, Coimbatore for HUMIFOGG humidification surveys and Classic RO plants.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact/" },
        ])}
      />
      <section className="border-b border-border bg-mist py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Contact", href: "/contact/" }]} />
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Get In Touch
          </p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-base text-body sm:text-lg">
            Reach our Coimbatore team for humidification site surveys, plant
            modifications, or RO systems.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Form Card */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="card-elevated space-y-5 p-6 sm:p-8">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Enquiry Options
                      </p>
                      <h2 className="mt-1 text-2xl font-bold text-ink">
                        Get a Free Site Survey
                      </h2>
                      <p className="mt-2 text-sm text-body">
                        Call, message on WhatsApp, or email our Coimbatore
                        engineering team directly for quotations and site visits.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={siteConfig.phones[0].href}
                        className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-surface transition hover:bg-primary-hover"
                      >
                        <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        <span>Call {siteConfig.phones[0].short}</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center gap-2 rounded-xl bg-whatsapp px-5 text-sm font-semibold text-ink transition hover:brightness-95"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={siteConfig.emails[0].href}
                        className="inline-flex h-12 items-center gap-2 rounded-xl border border-primary bg-surface px-5 text-sm font-semibold text-primary transition hover:bg-mist"
                      >
                        <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        <span>Email Us</span>
                      </a>
                    </div>
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>

            {/* Right: Stacked Info Cards + Business Details Card */}
            <div className="space-y-4 lg:col-span-5">
              {/* Business Details (GSTIN + Copy) */}
              <div className="card-elevated border-primary/30 bg-mist/40 p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-primary shadow-sm">
                    <ShieldCheck className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-base font-bold text-ink">
                      Business Details
                    </h2>
                    <p className="mt-1 text-sm font-medium text-ink">
                      {siteConfig.companyName}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface px-3 py-2">
                      <span className="text-xs text-body">
                        GSTIN:{" "}
                        <span className="font-mono font-semibold text-ink tabular-nums">
                          {siteConfig.gstin}
                        </span>
                      </span>
                      <CopyButton value={siteConfig.gstin} label="GSTIN" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-elevated p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-primary">
                    <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-ink">Call Us</h2>
                    <div className="mt-1.5 space-y-1">
                      {siteConfig.phones.map((phone) => (
                        <div key={phone.display}>
                          <a
                            href={phone.href}
                            className="text-base font-semibold text-ink hover:text-primary hover:underline"
                          >
                            {phone.display}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-elevated p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-primary">
                    <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-base font-bold text-ink">WhatsApp</h2>
                    <p className="mt-1 text-sm text-body">{siteConfig.whatsapp.display}</p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex h-10 items-center gap-2 rounded-xl bg-whatsapp px-4 text-xs font-semibold text-ink hover:brightness-95"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="card-elevated p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-primary">
                    <Mail className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-ink">Email</h2>
                    <div className="mt-1.5 space-y-1.5">
                      {siteConfig.emails.map((email) => (
                        <div key={email.address}>
                          <a
                            href={email.href}
                            className="break-all text-sm font-semibold text-ink hover:text-primary hover:underline"
                          >
                            {email.address}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-elevated p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-primary">
                    <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-ink">Address</h2>
                    <p className="mt-1 text-sm leading-relaxed text-body">
                      {siteConfig.companyName}
                      <br />
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>
              </div>

              <div className="card-elevated p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-primary">
                    <Clock className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-ink">Working Hours</h2>
                    <p className="mt-1 text-sm text-body">{siteConfig.hours.display}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Map */}
          <div className="card-elevated overflow-hidden p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold text-ink">Coimbatore Office Location</h2>
                <p className="mt-1 text-sm text-body">{siteConfig.address.full}</p>
              </div>
              <a
                href={siteConfig.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-primary bg-surface px-4 text-sm font-semibold text-primary transition hover:bg-mist"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-subtle">
              <iframe
                title="Classic Fogg & Aircool Systems Location Map"
                src={siteConfig.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
