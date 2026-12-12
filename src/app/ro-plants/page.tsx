import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Droplets, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getImageAsset } from "@/data/images";
import {
  roBenefitChips,
  roCapacityChips,
  roCapacityFootnote,
  roComparisonFootnote,
  roSpecifications,
  roVsUvComparison,
} from "@/data/ro-plants";
import { buildProductJsonLd, createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { SafeImage } from "@/components/SafeImage";

export const metadata = createPageMetadata({
  title: "Classic RO Water Purifiers (10 to 2,000 L/h)",
  description:
    "Water Guard / Classic RO plants from 10 to 2,000 L/h in Coimbatore for homes, offices, canteens, hospitals, and textile mills.",
  path: "/ro-plants/",
  keywords: ["RO plant Coimbatore", "industrial RO 1000 LPH", "Classic RO"],
});

export default function RoPlantsPage() {
  const realRoPhotos = [
    getImageAsset("ro-plant-01"),
    getImageAsset("ro-plant-02"),
    getImageAsset("ro-plant-03"),
  ].filter((asset) => Boolean(asset.src));

  return (
    <>
      <JsonLd
        data={buildProductJsonLd({
          name: `${siteConfig.roBrand} (${siteConfig.roSystemName})`,
          description:
            "Water Guard RO purification plants from 10 to 2,000 litres per hour.",
          image: realRoPhotos[0]?.src || "/og-image.png",
          path: "/ro-plants/",
          brand: siteConfig.roBrand,
        })}
      />

      {/* Hero (2-line intro) */}
      <section className="border-b border-border bg-mist py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "RO Plants", href: "/ro-plants/" }]} />
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {siteConfig.roBrand} · {siteConfig.roSystemName}
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold text-ink sm:text-4xl">
            Water Guard RO Plants — 10 to 2,000 L/h
          </h1>
          <p className="mt-3 max-w-2xl text-base text-body sm:text-lg">
            Reverse osmosis systems for homes, offices, canteens, and factories.
            Supplies safe drinking water and low-TDS fogging feed water.
          </p>

          {/* 6 Short Benefit Chips */}
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {roBenefitChips.map((chip) => (
              <li
                key={chip}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink shadow-sm"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{chip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Capacity Chips with Request Price */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Capacities
          </p>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
            Standard RO Capacities
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {roCapacityChips.map((model) => (
              <div
                key={model.capacity}
                className="card-elevated flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Droplets className="h-5 w-5 text-primary" strokeWidth={1.75} aria-hidden="true" />
                    <span className="text-xs font-semibold text-primary">
                      {model.label}
                    </span>
                  </div>
                  <p className="mt-3 font-heading text-2xl font-bold text-ink">
                    {model.capacity}
                  </p>
                  <p className="mt-1 text-xs text-body">{model.use}</p>
                </div>
                <Link
                  href={`/contact/?interest=RO+Plant&message=${encodeURIComponent(
                    `Please share pricing for ${model.label} (${model.capacity}).`
                  )}`}
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-3 text-xs font-semibold text-surface transition hover:bg-primary-hover"
                >
                  <span>Request price</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Real RO Photos */}
      {realRoPhotos.length > 0 && (
        <section className="border-y border-border bg-subtle py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Installations
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Classic RO Systems
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {realRoPhotos.map((asset) => (
                <figure key={asset.src} className="card-elevated overflow-hidden">
                  <div className="relative aspect-[4/3] w-full bg-surface">
                    <SafeImage
                      src={asset.src}
                      alt="Classic RO plant installation"
                      width={asset.width}
                      height={asset.height}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="p-4 text-sm font-semibold text-ink">
                    Classic RO plant installation
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Spec Table */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Technical Data
          </p>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
            RO Specifications
          </h2>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm">
            <table className="w-full min-w-[460px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-mist text-xs uppercase tracking-wider text-primary">
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Parameter
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Specification
                  </th>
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
      </section>

      {/* Compact RO vs UV Table */}
      <section className="border-t border-border bg-subtle py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Purification Comparison
          </p>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
            Water Guard RO vs UV Purifier
          </h2>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-mist text-xs uppercase tracking-wider text-ink">
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Substance
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    What It Is
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-center font-semibold text-primary">
                    Water Guard RO
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-center font-semibold">
                    UV Purifier
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {roVsUvComparison.map((row) => (
                  <tr key={row.contaminant} className="even:bg-subtle/50">
                    <th scope="row" className="px-5 py-3 font-semibold text-ink">
                      {row.contaminant}
                    </th>
                    <td className="px-5 py-3 text-body">{row.whatItIs}</td>
                    <td className="px-5 py-3 text-center">
                      {row.waterGuardRo ? (
                        <span
                          aria-label="Removed by Water Guard RO"
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-surface"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
                        </span>
                      ) : (
                        <X className="mx-auto h-4 w-4 text-body" aria-hidden="true" />
                      )}
                    </td>
                    <td className="px-5 py-3 text-center">
                      {row.uvPurifier ? (
                        <span
                          aria-label="Reduced by UV purifier"
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-surface"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
                        </span>
                      ) : (
                        <span aria-label="Not removed by UV purifier" className="inline-flex text-body">
                          <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-body">{roComparisonFootnote}</p>
        </div>
      </section>

      <CtaBand
        eyebrow="Classic RO"
        heading="Need Help Sizing an RO Plant?"
        description="Share your raw water TDS and daily requirement for an accurate quote."
        primaryLabel="Request RO Quote"
        primaryHref="/contact/?interest=RO+Plant"
        showCalculator={false}
      />
    </>
  );
}
