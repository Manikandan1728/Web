import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerQuickLinks } from "@/data/navigation";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-subtle pb-24 text-body md:pb-16">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Logo Block, Hours & GSTIN */}
          <div className="lg:col-span-5">
            <BrandLogo asLink={false} />
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-body">
              {siteConfig.positioningLine}
            </p>
            <p className="mt-4 inline-flex items-start gap-2 text-xs text-body">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{siteConfig.hours.display}</span>
            </p>
            <p className="mt-2.5 flex items-center gap-2 text-xs text-ink">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>
                GSTIN:{" "}
                <span className="font-mono font-semibold tabular-nums">
                  {siteConfig.gstin}
                </span>
              </span>
            </p>
          </div>

          {/* 5 Page Links */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body transition hover:text-primary hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Contact Us
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-body">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{siteConfig.address.full}</span>
              </li>
              {siteConfig.phones.map((phone) => (
                <li key={phone.display} className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <a
                    href={phone.href}
                    className="font-semibold text-ink hover:text-primary hover:underline"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              {siteConfig.emails.map((email) => (
                <li key={email.address} className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <a
                    href={email.href}
                    className="break-all hover:text-primary hover:underline"
                  >
                    {email.address}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Link & Copyright Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-body sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.companyName}. All rights reserved.
          </p>
          <Link
            href="/legal/"
            className="font-medium text-body hover:text-primary hover:underline"
          >
            Legal &amp; Policies (Terms · Privacy · Disclaimer · Warranty)
          </Link>
        </div>
      </div>
    </footer>
  );
}
