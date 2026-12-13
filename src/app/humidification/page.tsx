import Link from "next/link";
import { ArrowRight, CheckCircle2, Factory } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  comparisonRows,
  humidificationSections,
  textileDepartments,
} from "@/data/humidification";
import { getRealNozzlePhotos } from "@/data/images";
import {
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
  createPageMetadata,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { SafeImage } from "@/components/SafeImage";
import { SavingsCalculatorClient } from "@/components/SavingsCalculatorClient";
import { SiteVideoPlayer } from "@/components/SiteVideoPlayer";

export const metadata = createPageMetadata({
  title: "HUMIFOGG Humidification Systems",
  description:
    "Direct humidification saving up to 90% power, existing plant modification retrofits, ultra-fogging nozzles, high-pressure pumps, and ±1% humidity automation.",
  path: "/humidification/",
});

export default function HumidificationPage() {
  const realNozzles = getRealNozzlePhotos();

  return (
    <>
      <JsonLd
        data={buildProductJsonLd({
          name: "HUMIFOGG Humidification Systems",
          description: siteConfig.positioningLine,
          image: "/images/real/pump-01.webp",
          path: "/humidification/",
          brand: siteConfig.humidificationBrand,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Humidification", href: "/humidification/" },
        ])}
      />

      {/* 1. Introduction Hero */}
      <section className="border-b border-border bg-mist py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Humidification", href: "/humidification/" }]} />
          <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
            {siteConfig.humidificationBrand}
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold text-ink sm:text-4xl">
            Power-Saving Industrial &amp; Textile Humidification
          </h1>
          <p className="mt-3 max-w-2xl text-base text-body sm:text-lg">
            Complete direct fogging systems and existing air-washer retrofits
            engineered with pre-treatment filtration and automatic ±1% RH
            control.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact/?interest=Industrial+Humidification"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:bg-primary-hover"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <a
              href="#estimator"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-primary bg-surface px-5 text-sm font-semibold text-primary transition hover:bg-subtle"
            >
              <span>Estimate Power Savings</span>
            </a>
          </div>
        </div>
      </section>

      {/* Sticky Mini-Menu */}
      <nav
        aria-label="Humidification sections"
        style={{ top: "var(--header-h)" }}
        className="sticky z-30 border-b border-border bg-surface/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#how-system-works"
            className="whitespace-nowrap rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition hover:border-secondary hover:bg-mist hover:text-secondary"
          >
            How It Works
          </a>
          {humidificationSections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="whitespace-nowrap rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition hover:border-secondary hover:bg-mist hover:text-secondary"
            >
              {sec.label}
            </a>
          ))}
          <a
            href="#estimator"
            className="whitespace-nowrap rounded-xl border border-secondary/30 bg-mist px-4 py-2 text-xs font-semibold text-secondary transition hover:border-secondary"
          >
            Savings Estimator
          </a>
        </div>
      </nav>

      {/* 2. How the Humidification System Works */}
      <section
        id="how-system-works"
        className="scroll-mt-[calc(var(--header-h)+16px)] border-b border-border bg-surface py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              System Architecture
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              How the Humidification System Works
            </h2>
            <p className="mt-2 text-base text-body">
              Pre-treated water is pressurised to overhead nozzles, atomising
              into rapid-evaporating micro-fog regulated by zone sensors.
            </p>
          </div>

          <div className="card-elevated overflow-x-auto p-6 sm:p-8">
            <ol className="grid gap-3 sm:hidden">
              {[
                "Water Pre-Treatment",
                "High-Pressure Pump Unit",
                "Overhead Fog Nozzle Lines",
                "±1% RH Controller Feedback",
              ].map((stepLabel, idx) => (
                <li
                  key={stepLabel}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
                    idx === 3
                      ? "border-primary bg-primary text-surface"
                      : "border-secondary/30 bg-mist text-ink"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      idx === 3
                        ? "bg-surface text-primary"
                        : "bg-primary text-surface"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-bold">{stepLabel}</span>
                </li>
              ))}
            </ol>

            <svg
              viewBox="0 0 880 148"
              role="img"
              aria-labelledby="humi-flow-title"
              className="mx-auto hidden h-auto w-full max-w-[880px] sm:block"
            >
              <title id="humi-flow-title">
                4-step HUMIFOGG humidification flow: Water Pre-Treatment,
                High-Pressure Pump Unit, Overhead Fog Nozzle Lines, and RH
                Controller Feedback
              </title>

              <rect x="8" y="24" width="180" height="92" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.75" />
              <text x="98" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">STEP 01</text>
              <text x="98" y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">Water Pre-Treatment</text>

              <line x1="188" y1="70" x2="226" y2="70" stroke="#1D4ED8" strokeWidth="2" />
              <polygon points="226,64 236,70 226,76" fill="#1D4ED8" />

              <rect x="236" y="24" width="185" height="92" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.75" />
              <text x="328" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">STEP 02</text>
              <text x="328" y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">High-Pressure Pump</text>

              <line x1="421" y1="70" x2="459" y2="70" stroke="#1D4ED8" strokeWidth="2" />
              <polygon points="459,64 469,70 459,76" fill="#1D4ED8" />

              <rect x="469" y="24" width="195" height="92" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.75" />
              <text x="566" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">STEP 03</text>
              <text x="566" y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">Overhead Nozzle Lines</text>

              <line x1="664" y1="70" x2="702" y2="70" stroke="#1D4ED8" strokeWidth="2" />
              <polygon points="702,64 712,70 702,76" fill="#1D4ED8" />

              <rect x="712" y="24" width="160" height="92" rx="14" fill="#0B2545" />
              <text x="792" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#BAE6FD">STEP 04</text>
              <text x="792" y="76" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">±1% RH Sensor</text>
              <text x="792" y="96" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">Control Loop</text>
            </svg>
          </div>
        </div>
      </section>

      {/* 3. Equipment & System Sections */}
      <div>
        {humidificationSections.map((sec, idx) => {
          const isNozzlesSection = sec.id === "nozzles-and-pumps";
          const hasPrimaryMedia = sec.mediaType !== "none" && Boolean(sec.mediaSrc);

          return (
            <section
              key={sec.id}
              id={sec.id}
              className={`scroll-mt-[calc(var(--header-h)+16px)] border-b border-border py-16 lg:py-20 ${
                idx % 2 === 0 ? "bg-subtle" : "bg-surface"
              }`}
            >
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-10 lg:grid-cols-12">
                  <div className={hasPrimaryMedia ? "lg:col-span-6" : "lg:col-span-12"}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                      {sec.label}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                      {sec.heading}
                    </h2>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-body">
                      {sec.summary}
                    </p>

                    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                      {sec.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm font-medium text-ink"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {sec.mediaType === "video" && sec.mediaSrc && (
                    <figure className="lg:col-span-6">
                      <div className="card-elevated overflow-hidden p-2.5">
                        <SiteVideoPlayer
                          src={sec.mediaSrc}
                          poster={sec.mediaPoster || ""}
                          title={sec.mediaCaption || sec.heading}
                          orientation={sec.mediaOrientation || "landscape"}
                        />
                        {sec.mediaCaption && (
                          <figcaption className="mt-2 px-2 pb-1 text-center text-xs font-medium text-body">
                            {sec.mediaCaption}
                          </figcaption>
                        )}
                      </div>
                    </figure>
                  )}

                  {sec.mediaType === "image" && sec.mediaSrc && (
                    <figure className="lg:col-span-6">
                      <div className="card-elevated overflow-hidden p-2">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-subtle">
                          <SafeImage
                            src={sec.mediaSrc}
                            alt={sec.mediaCaption || sec.heading}
                            width={sec.mediaWidth || 1000}
                            height={sec.mediaHeight || 750}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        {sec.mediaCaption && (
                          <figcaption className="px-2 py-2 text-xs font-medium text-body">
                            {sec.mediaCaption}
                          </figcaption>
                        )}
                      </div>
                    </figure>
                  )}
                </div>

                {isNozzlesSection && realNozzles.length > 0 && (
                  <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {realNozzles.map((nozzle) => (
                      <figure key={nozzle.id} className="card-elevated overflow-hidden">
                        <div className="relative aspect-square w-full bg-subtle">
                          <SafeImage
                            src={nozzle.src}
                            alt={nozzle.alt}
                            width={nozzle.width}
                            height={nozzle.height}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <figcaption className="p-4 text-sm font-semibold text-ink">
                          {nozzle.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* 4. Applications & Technical Overview */}
      <section className="border-b border-border bg-mist/60 py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] space-y-12 px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Applications &amp; Comparison
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Textile Mill Applications &amp; Technical Advantages
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {textileDepartments.map((dept) => (
                <div
                  key={dept.name}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-bold text-ink shadow-sm"
                >
                  <Factory className="h-4 w-4 shrink-0 text-secondary" strokeWidth={1.75} aria-hidden="true" />
                  <span>{dept.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-mist text-xs uppercase tracking-wider text-primary">
                  <th scope="col" className="px-6 py-4 font-semibold">Parameter</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Conventional Plant</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-secondary">HUMIFOGG Direct</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparisonRows.map((row, idx) => (
                  <tr key={row.feature} className={idx % 2 === 1 ? "bg-subtle/60" : "bg-surface"}>
                    <th scope="row" className="px-6 py-3.5 font-semibold text-ink">{row.feature}</th>
                    <td className="px-6 py-3.5 text-body">{row.conventional}</td>
                    <td className="px-6 py-3.5 font-semibold text-primary">{row.humifogg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Power Savings Estimator */}
      <section
        id="estimator"
        className="scroll-mt-[calc(var(--header-h)+16px)] border-b border-border bg-surface py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Estimator
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Estimate Annual Power Savings
            </h2>
          </div>
          <SavingsCalculatorClient />
        </div>
      </section>

      {/* 6. Related Solutions */}
      <section className="bg-subtle py-12">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Related Solutions
            </p>
            <h2 className="mt-1 text-xl font-bold text-ink">
              Need Low-TDS Feed Water or Drinking Water Systems?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/ro-plants/"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-primary bg-surface px-4 text-sm font-semibold text-primary hover:bg-mist"
            >
              <span>Classic RO Plants</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link
              href="/gallery/"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-ink hover:bg-mist"
            >
              <span>Project Gallery</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Enquiry CTA */}
      <CtaBand
        eyebrow="Free Survey"
        heading="Looking for the Right Industrial Solution?"
        description="Share your mill department dimensions and current power load for a quotation."
        primaryLabel="Request a Quote"
        showWhatsapp
      />
    </>
  );
}
