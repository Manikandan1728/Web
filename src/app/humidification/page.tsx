import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { humidificationSections } from "@/data/humidification";
import { getRealNozzlePhotos } from "@/data/images";
import { buildProductJsonLd, createPageMetadata } from "@/lib/seo";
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
  keywords: [
    "direct humidification system",
    "humidification plant modification",
    "fog nozzles for spinning mill",
  ],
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

      {/* Hero */}
      <section className="border-b border-border bg-mist py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Humidification", href: "/humidification/" }]} />
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {siteConfig.humidificationBrand}
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold text-ink sm:text-4xl">
            Power-Saving Textile Mill Humidification
          </h1>
          <p className="mt-3 max-w-2xl text-base text-body sm:text-lg">
            Complete direct fogging systems and air-washer retrofits with water
            treatment and automatic ±1% control.
          </p>
        </div>
      </section>

      {/* Sticky Mini-Menu */}
      <nav
        aria-label="Humidification sections"
        style={{ top: "var(--header-h)" }}
        className="sticky z-30 border-b border-border bg-surface/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {humidificationSections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="whitespace-nowrap rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition hover:border-primary hover:bg-mist hover:text-primary"
            >
              {sec.label}
            </a>
          ))}
          <a
            href="#estimator"
            className="whitespace-nowrap rounded-xl border border-border bg-mist px-4 py-2 text-xs font-semibold text-primary transition hover:border-primary"
          >
            Savings Estimator
          </a>
        </div>
      </nav>

      {/* 4 Anchored Sections */}
      <div>
        {humidificationSections.map((sec, idx) => {
          const isNozzlesSection = sec.id === "nozzles-and-pumps";
          const hasPrimaryMedia = sec.mediaType !== "none" && Boolean(sec.mediaSrc);

          return (
            <section
              key={sec.id}
              id={sec.id}
              className={`scroll-mt-[calc(var(--header-h)+16px)] border-b border-border py-16 lg:py-20 ${
                idx % 2 === 1 ? "bg-subtle" : "bg-surface"
              }`}
            >
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
                <div
                  className={
                    hasPrimaryMedia
                      ? "grid items-center gap-10 lg:grid-cols-12"
                      : "max-w-3xl"
                  }
                >
                  <div className={hasPrimaryMedia ? "lg:col-span-6" : ""}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {sec.label}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                      {sec.heading}
                    </h2>
                    <p className="mt-3 text-base text-body">{sec.summary}</p>
                    <ul className="mt-5 space-y-2.5">
                      {sec.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm font-medium text-ink"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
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
                      <div
                        className={
                          sec.mediaOrientation === "portrait"
                            ? "card-elevated mx-auto max-w-[300px] overflow-hidden p-3"
                            : "card-elevated overflow-hidden p-2"
                        }
                      >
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

                {/* Auto-discovered nozzle-*.webp photos appear here when added to public/images/real/ */}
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

      {/* Compact Savings Estimator */}
      <section
        id="estimator"
        className="scroll-mt-[calc(var(--header-h)+16px)] bg-surface py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Estimator
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Estimate Annual Power Savings
            </h2>
          </div>
          <SavingsCalculatorClient />
        </div>
      </section>

      <CtaBand
        eyebrow="Free Survey"
        heading="Get a Free Site Survey"
        description="Share your mill department dimensions and current power load for a quotation."
      />
    </>
  );
}
