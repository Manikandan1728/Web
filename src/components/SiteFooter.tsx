import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerQuickLinks } from "@/data/navigation";
import { BrandLogo } from "./BrandLogo";

const serviceLinks = [
  { label: "Industrial Humidification", href: "/humidification/#direct-humidification" },
  { label: "Plant Modification Retrofits", href: "/humidification/#plant-modification" },
  { label: "Nozzles & High-Pressure Pumps", href: "/humidification/#nozzles-and-pumps" },
  { label: "Automation & Controllers", href: "/humidification/#automation" },
  { label: "Classic RO Plants (10–2,000 L/h)", href: "/ro-plants/" },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-subtle pb-24 text-body md:pb-16">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Company Identity, Hours & GSTIN */}
          <div className="lg:col-span-4">
            <BrandLogo asLink={false} />
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-secondary">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-body">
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

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body transition hover:text-secondary hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Solutions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body transition hover:text-secondary hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3">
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
                    className="font-semibold text-ink hover:text-secondary hover:underline"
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
                    className="break-all hover:text-secondary hover:underline"
                  >
                    {email.address}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Links & Copyright Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-body sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-medium">
            <Link href="/legal/#privacy" className="hover:text-secondary hover:underline">
              Privacy Policy
            </Link>
            <Link href="/legal/#warranty-service" className="hover:text-secondary hover:underline">
              Warranty &amp; Service
            </Link>
            <Link href="/legal/#terms" className="hover:text-secondary hover:underline">
              Terms &amp; Conditions
            </Link>
            <Link href="/legal/#disclaimer" className="hover:text-secondary hover:underline">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
