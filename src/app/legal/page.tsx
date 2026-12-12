import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Legal & Policies",
  description:
    "Terms & Conditions, Privacy Policy, Disclaimer, and Warranty & Service Policy for Classic Fogg & Aircool Systems.",
  path: "/legal/",
});

const legalSections = [
  { id: "terms", label: "Terms & Conditions" },
  { id: "privacy", label: "Privacy Policy" },
  { id: "disclaimer", label: "Disclaimer" },
  { id: "warranty-service", label: "Warranty & Service" },
];

export default function LegalPage() {
  return (
    <>
      <section className="border-b border-border bg-mist py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Legal", href: "/legal/" }]} />
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Policies
          </p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
            Legal &amp; Policies
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-body">
            <span>Last updated: {siteConfig.buildDate}</span>
            <span>
              GSTIN:{" "}
              <span className="font-mono font-semibold text-ink tabular-nums">
                {siteConfig.gstin}
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Top Mini-Menu */}
      <nav
        aria-label="Legal sections"
        style={{ top: "var(--header-h)" }}
        className="sticky z-30 border-b border-border bg-surface/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {legalSections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="whitespace-nowrap rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition hover:border-primary hover:bg-mist hover:text-primary"
            >
              {sec.label}
            </a>
          ))}
        </div>
      </nav>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[920px] space-y-12 px-4 text-sm leading-relaxed text-body sm:px-6 lg:px-8">
          {/* 1. Terms & Conditions */}
          <article id="terms" className="scroll-mt-[calc(var(--header-h)+16px)] space-y-4 border-b border-border pb-10 pt-4">
            <h2 className="text-2xl font-bold text-ink">1. Terms &amp; Conditions</h2>
            <p>
              This website is operated by {siteConfig.companyName},{" "}
              {siteConfig.address.full} (GSTIN:{" "}
              <span className="font-mono font-semibold text-ink tabular-nums">
                {siteConfig.gstin}
              </span>
              ). Product specifications on this site are indicative and may
              change without prior notice.
            </p>
            <p>
              Prices, GST, payment schedules, delivery timelines, and scope of
              work apply solely as stated in the written quotation or order
              confirmation. Customers are responsible for site access, power, raw
              water supply, and civil work unless agreed otherwise in writing.
            </p>
            <p>
              Energy-saving figures are maximum &ldquo;up to&rdquo; values
              dependent on site conditions, water quality, and maintenance. All
              disputes are governed by the laws of India under the courts of
              Coimbatore, Tamil Nadu.
            </p>
          </article>

          {/* 2. Privacy Policy */}
          <article id="privacy" className="scroll-mt-[calc(var(--header-h)+16px)] space-y-4 border-b border-border pb-10 pt-4">
            <h2 className="text-2xl font-bold text-ink">2. Privacy Policy</h2>
            <p>
              When you submit the enquiry form, we collect your name, phone
              number, optional email address, and message solely to respond and
              prepare quotations. Form submissions are delivered to our inbox via
              Web3Forms, while WhatsApp buttons open your own WhatsApp app.
            </p>
            <p>
              We do not sell personal data to third parties and we do not use
              tracking cookies. In line with India&apos;s Digital Personal Data
              Protection Act, 2023, you may email{" "}
              <a
                href={siteConfig.emails[0].href}
                className="font-semibold text-primary underline"
              >
                {siteConfig.emails[0].address}
              </a>{" "}
              to request access, correction, or deletion of your contact details.
            </p>
          </article>

          {/* 3. Disclaimer */}
          <article id="disclaimer" className="scroll-mt-[calc(var(--header-h)+16px)] space-y-4 border-b border-border pb-10 pt-4">
            <h2 className="text-2xl font-bold text-ink">3. Disclaimer</h2>
            <p>
              Power-saving figures (&ldquo;up to&rdquo; percentages) and the
              online Savings Estimator provide indicative estimates only. Actual
              results depend on department area, ambient climate, connected load,
              water TDS, and scheduled maintenance.
            </p>
            <p>
              RO output and recovery vary based on feed water TDS, hardness, and
              operating pressure. Please book a site survey or water test for
              project-specific sizing.
            </p>
          </article>

          {/* 4. Warranty & Service Policy */}
          <article id="warranty-service" className="scroll-mt-[calc(var(--header-h)+16px)] space-y-4 pt-4">
            <h2 className="text-2xl font-bold text-ink">4. Warranty &amp; Service Policy</h2>
            <p>
              Equipment warranty period and coverage apply solely as stated in
              the written quotation, purchase order, or tax invoice. Warranty
              typically excludes consumables (filters, cartridges, membranes),
              untreated water scaling, voltage fluctuations, misuse, or
              unauthorised repairs.
            </p>
            <p>
              For service support, spare nozzles, or maintenance requests during{" "}
              {siteConfig.hours.display}, call{" "}
              <a
                href={siteConfig.phones[0].href}
                className="font-semibold text-primary underline"
              >
                {siteConfig.phones[0].display}
              </a>{" "}
              or email{" "}
              <a
                href={siteConfig.emails[0].href}
                className="font-semibold text-primary underline"
              >
                {siteConfig.emails[0].address}
              </a>
              . Annual maintenance arrangements are available on request.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
