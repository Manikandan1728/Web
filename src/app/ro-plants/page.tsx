import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  Cpu,
  Cylinder,
  Filter,
  FlaskConical,
  Gauge,
  Layers,
  MessageCircle,
  X,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { getImageAsset, getRealRoPhotos } from "@/data/images";
import {
  roBenefitChips,
  roBenefitsFootnote,
  roBenefitsSummary,
  roCapacityFootnote,
  roCapacityModels,
  roComparisonFootnote,
  roFaqItems,
  roHeroFacts,
  roPlantComponents,
  roProcessCaption,
  roSpecifications,
  roVsUvComparison,
} from "@/data/ro-plants";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductJsonLd,
  createPageMetadata,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordionClient } from "@/components/FaqAccordionClient";
import { JsonLd } from "@/components/JsonLd";
import { MotionSection } from "@/components/MotionSection";
import { RoCapacityPicker } from "@/components/RoCapacityPicker";
import { RoShowcaseGallery } from "@/components/RoShowcaseGallery";
import { SafeImage } from "@/components/SafeImage";

export const metadata = createPageMetadata({
  title: "Industrial & Commercial RO 10–2,000 L/h | Classic Fogg",
  description:
    "Classic RO reverse osmosis water purification plants from 10 to 2,000 L/h in Coimbatore by Classic Fogg & Aircool Systems for homes, offices, and factories.",
  path: "/ro-plants/",
  exactTitle: true,
});

const componentIcons = [
  Cylinder,
  Filter,
  Layers,
  Gauge,
  FlaskConical,
  Activity,
  Cpu,
];

export default function RoPlantsPage() {
  const realRoPhotos = getRealRoPhotos();
  const heroRoPhoto = getImageAsset("ro-plant-03");
  const roWhatsappHref = buildWhatsAppUrl(
    "Hi, I need details about an RO plant"
  );

  return (
    <>
      <JsonLd
        data={buildProductJsonLd({
          name: "Classic RO Water Purification Plants",
          description:
            "Reverse osmosis water purification plants from 10 to 2,000 litres per hour.",
          image: heroRoPhoto.src || realRoPhotos[0]?.src || "/og-image.png",
          path: "/ro-plants/",
          brand: siteConfig.roBrand,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "RO Plants", href: "/ro-plants/" },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(roFaqItems)} />

      {/* 1. Hero (Left copy + CTAs, Right ro-plant-03 large photo, 4 fact chips under) */}
      <section className="border-b border-border bg-gradient-to-br from-surface via-surface to-mist py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "RO Plants", href: "/ro-plants/" }]} />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                {siteConfig.roBrand}
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-[42px]">
                Classic RO Water Purification Plants
              </h1>
              <p className="mt-4 text-base leading-relaxed text-body sm:text-lg">
                Reverse osmosis systems from 10 to 2,000 litres per hour for
                homes, offices, institutions, and industrial process water.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact/?interest=RO+Plant"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:-translate-y-0.5 hover:bg-primary-hover active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>

                <a
                  href={roWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 text-sm font-semibold text-ink transition hover:brightness-95 active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {heroRoPhoto.src && (
              <div className="lg:col-span-6">
                <div className="card-elevated overflow-hidden p-2.5">
                  <div className="relative aspect-[1000/724] w-full overflow-hidden rounded-xl bg-subtle">
                    <SafeImage
                      src={heroRoPhoto.src}
                      alt={heroRoPhoto.alt}
                      width={heroRoPhoto.width}
                      height={heroRoPhoto.height}
                      priority
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {roHeroFacts.map((fact) => (
              <li
                key={fact}
                className="flex items-center gap-2.5 rounded-2xl border border-border bg-surface px-4 py-3.5 text-sm font-semibold text-ink shadow-sm"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-secondary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Capacity Picker */}
      <MotionSection className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Select Capacity
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Choose Your RO Output Rate
            </h2>
          </div>
          <RoCapacityPicker />
        </div>
      </MotionSection>

      {/* 3. Photos */}
      {realRoPhotos.length > 0 && (
        <MotionSection className="border-y border-border bg-mist py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Plant Photographs
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                Classic RO Assemblies
              </h2>
            </div>
            <RoShowcaseGallery photos={realRoPhotos} />
          </div>
        </MotionSection>
      )}

      {/* 4. What Is in a Plant */}
      <MotionSection className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Plant Architecture
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              What Is in a Plant
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {roPlantComponents.map((item, idx) => {
              const Icon = componentIcons[idx] || Layers;
              return (
                <div key={item.title} className="card-elevated p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-primary">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-body">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </MotionSection>

      {/* 5. How RO Works (Inline 4-Step Flow) */}
      <MotionSection className="border-y border-border bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Purification Flow
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              How RO Works
            </h2>
          </div>

          <div className="card-elevated overflow-x-auto p-6 sm:p-8">
            <ol className="grid gap-3 sm:hidden">
              {[
                "Raw Water",
                "Pre-Treatment",
                "High-Pressure Pump & RO Membrane",
                "Treated Water",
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
              aria-labelledby="ro-flow-title"
              className="mx-auto hidden h-auto w-full max-w-[880px] sm:block"
            >
              <title id="ro-flow-title">
                4-step reverse osmosis flow: Raw water to Pre-treatment to
                High-pressure pump and RO membrane to Treated water
              </title>

              <rect x="8" y="24" width="180" height="92" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.75" />
              <text x="98" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">STEP 01</text>
              <text x="98" y="82" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F172A">Raw Water</text>

              <line x1="188" y1="70" x2="226" y2="70" stroke="#1D4ED8" strokeWidth="2" />
              <polygon points="226,64 236,70 226,76" fill="#1D4ED8" />

              <rect x="236" y="24" width="180" height="92" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.75" />
              <text x="326" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">STEP 02</text>
              <text x="326" y="82" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F172A">Pre-Treatment</text>

              <line x1="416" y1="70" x2="454" y2="70" stroke="#1D4ED8" strokeWidth="2" />
              <polygon points="454,64 464,70 454,76" fill="#1D4ED8" />

              <rect x="464" y="24" width="200" height="92" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.75" />
              <text x="564" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">STEP 03</text>
              <text x="564" y="74" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">High-Pressure Pump</text>
              <text x="564" y="94" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">&amp; RO Membrane</text>

              <line x1="664" y1="70" x2="702" y2="70" stroke="#1D4ED8" strokeWidth="2" />
              <polygon points="702,64 712,70 702,76" fill="#1D4ED8" />

              <rect x="712" y="24" width="160" height="92" rx="14" fill="#0B2545" />
              <text x="792" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#BAE6FD">STEP 04</text>
              <text x="792" y="82" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">Treated Water</text>
            </svg>
            <p className="mt-4 text-center text-xs font-medium text-body">
              {roProcessCaption}
            </p>
          </div>
        </div>
      </MotionSection>

      {/* 6. Benefits */}
      <MotionSection className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Advantages
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Clean Water Benefits
            </h2>
            <p className="mt-3 text-base text-body">{roBenefitsSummary}</p>
          </div>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {roBenefitChips.map((chip) => (
              <li
                key={chip}
                className="flex items-center gap-3 rounded-2xl border border-border bg-subtle px-4 py-3.5 text-sm font-semibold text-ink"
              >
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-secondary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{chip}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-body">{roBenefitsFootnote}</p>
        </div>
      </MotionSection>

      {/* 7. Specifications & Capacity Comparison Matrix */}
      <MotionSection className="border-y border-border bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] space-y-12 px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Technical Data
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              RO Specifications
            </h2>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm">
              <table className="w-full min-w-[460px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-mist text-xs uppercase tracking-wider text-primary">
                    <th scope="col" className="px-6 py-4 font-semibold">Parameter</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Specification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {roSpecifications.map((row) => (
                    <tr key={row.parameter} className="even:bg-subtle/50">
                      <th scope="row" className="w-1/2 px-6 py-4 font-semibold text-ink">
                        {row.parameter}
                      </th>
                      <td className="px-6 py-4 text-body">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-body">{roCapacityFootnote}</p>
          </div>

          {/* Capacity Comparison Table */}
          <div>
            <h3 className="text-xl font-bold text-ink">
              Compare All RO Capacities
            </h3>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-mist text-xs uppercase tracking-wider text-primary">
                    <th scope="col" className="sticky left-0 z-10 border-r border-border bg-mist px-5 py-3.5 font-semibold">
                      Capacity
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Segment</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Typical Use</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Max Feed TDS</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Recovery</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Voltage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {roCapacityModels.map((m, idx) => (
                    <tr key={m.value} className={idx % 2 === 1 ? "bg-subtle" : "bg-surface"}>
                      <th
                        scope="row"
                        className={`sticky left-0 z-10 border-r border-border px-5 py-3 font-bold text-primary ${
                          idx % 2 === 1 ? "bg-subtle" : "bg-surface"
                        }`}
                      >
                        {m.capacityLabel}
                      </th>
                      <td className="px-5 py-3 text-body">{m.segmentLabel}</td>
                      <td className="px-5 py-3 font-medium text-ink">{m.typicalUse}</td>
                      <td className="px-5 py-3 text-body">500 / 2,000 ppm*</td>
                      <td className="px-5 py-3 text-body">20%</td>
                      <td className="px-5 py-3 text-body">220–440 V AC</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* 8. RO vs UV Table */}
      <MotionSection className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Purification Comparison
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                Classic RO vs UV Purifier
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-ink">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-surface">
                  <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>Removed / reduced</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border bg-subtle text-body">
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </span>
                <span>Not removed</span>
              </span>
            </div>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-mist text-xs uppercase tracking-wider text-ink">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 border-r border-border bg-mist px-5 py-3.5 font-semibold"
                  >
                    Substance
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    What It Is
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-center font-semibold text-secondary">
                    Classic RO
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-center font-semibold">
                    UV Purifier
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {roVsUvComparison.map((row, idx) => (
                  <tr
                    key={row.contaminant}
                    className={idx % 2 === 1 ? "bg-subtle" : "bg-surface"}
                  >
                    <th
                      scope="row"
                      className={`sticky left-0 z-10 border-r border-border px-5 py-3 font-semibold text-ink ${
                        idx % 2 === 1 ? "bg-subtle" : "bg-surface"
                      }`}
                    >
                      {row.contaminant}
                    </th>
                    <td className="px-5 py-3 text-body">{row.whatItIs}</td>
                    <td className="px-5 py-3 text-center">
                      {row.classicRo ? (
                        <>
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-surface">
                            <Check className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
                          </span>
                          <span className="sr-only">Removed</span>
                        </>
                      ) : (
                        <>
                          <span className="inline-flex h-6 w-6 items-center justify-center text-body">
                            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                          </span>
                          <span className="sr-only">Not removed</span>
                        </>
                      )}
                    </td>
                    <td className="px-5 py-3 text-center">
                      {row.uvPurifier ? (
                        <>
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-surface">
                            <Check className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
                          </span>
                          <span className="sr-only">Removed</span>
                        </>
                      ) : (
                        <>
                          <span className="inline-flex h-6 w-6 items-center justify-center text-body">
                            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                          </span>
                          <span className="sr-only">Not removed</span>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-body">{roComparisonFootnote}</p>
        </div>
      </MotionSection>

      {/* 9. FAQ */}
      <MotionSection className="border-t border-border bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              FAQ
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              RO Plant Questions
            </h2>
          </div>
          <FaqAccordionClient items={roFaqItems} />
        </div>
      </MotionSection>

      {/* Related Solutions */}
      <section className="border-t border-border bg-surface py-12">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Related Solutions
            </p>
            <h2 className="mt-1 text-xl font-bold text-ink">
              Explore Textile Humidification &amp; Site Installations
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/humidification/"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-primary bg-surface px-4 text-sm font-semibold text-primary hover:bg-mist"
            >
              <span>HUMIFOGG Humidification</span>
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

      {/* 10. Closing CTA Band */}
      <CtaBand
        eyebrow="Classic RO"
        heading="Need Help Sizing an RO Plant?"
        description="Share your raw water TDS and daily requirement for an accurate quote."
        primaryLabel="Request RO Quote"
        primaryHref="/contact/?interest=RO+Plant"
        showCalculator={false}
        showWhatsapp
        whatsappMessage="Hi, I need details about an RO plant"
      />
    </>
  );
}
