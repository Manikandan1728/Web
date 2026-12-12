import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Compass,
  Droplets,
  Factory,
  Gauge,
  Layers,
  Leaf,
  Package,
  Phone,
  Settings,
  ShieldCheck,
  Sparkles,
  Wind,
  Wrench,
  XCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { faqItems } from "@/data/faq";
import {
  comparisonRows,
  howItWorksSteps,
  keyStats,
  textileDepartments,
} from "@/data/humidification";
import { getImageAsset, getRealNozzlePhotos } from "@/data/images";
import { buildFaqJsonLd, buildProductJsonLd, createPageMetadata } from "@/lib/seo";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordionClient } from "@/components/FaqAccordionClient";
import { JsonLd } from "@/components/JsonLd";
import { MotionSection } from "@/components/MotionSection";
import { SafeImage } from "@/components/SafeImage";
import { SiteVideoPlayer } from "@/components/SiteVideoPlayer";

export const metadata = createPageMetadata({
  title: `${siteConfig.companyName} (${siteConfig.secondaryName}) | Power Saving Humidification Coimbatore`,
  description:
    "HUMIFOGG ultra-fogging humidification systems cutting textile mill power costs by up to 90%, plant modification retrofits, and Classic RO water purifiers in Coimbatore.",
  path: "/",
  keywords: [
    "textile humidification Coimbatore",
    "fogging system for textile mills",
    "power saving humidification",
    "RO plant Coimbatore",
  ],
});

const stepIcons = [ClipboardList, Compass, Wrench, Settings];
const deptIcons = [Factory, Wind, Layers, Package, Gauge];

export default function HomePage() {
  const heroImage = getImageAsset("hero-mill");
  const pumpImage = getImageAsset("pump-01");
  const realNozzles = getRealNozzlePhotos();

  return (
    <>
      <JsonLd
        data={buildProductJsonLd({
          name: "HUMIFOGG Direct Humidification System",
          description: siteConfig.positioningLine,
          image: heroImage.src || pumpImage.src || "/og-image.png",
          path: "/humidification/",
          brand: siteConfig.humidificationBrand,
        })}
      />
      <JsonLd data={buildFaqJsonLd(faqItems)} />

      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-surface via-surface to-mist py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="mist-layer-1 pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="mist-layer-2 pointer-events-none absolute -bottom-16 right-8 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
        />

        <div
          className={
            heroImage.src
              ? "relative mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8"
              : "relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8"
          }
        >
          <div className={heroImage.src ? "lg:col-span-6" : "max-w-3xl"}>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-sm">
              <Leaf className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>
                {siteConfig.humidificationBrand} · {siteConfig.tagline}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Power-Saving Humidification for Textile Mills
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-body">
              HUMIFOGG ultra-fogging nozzles cut humidification power cost{" "}
              <strong className="font-semibold text-primary">up to 90%</strong>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact/"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:bg-primary-hover"
              >
                <span>Get a Free Site Survey</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>

              <a
                href={siteConfig.phones[0].href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-primary bg-surface px-5 text-sm font-semibold text-primary transition hover:bg-mist"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Call {siteConfig.phones[0].short}</span>
              </a>
            </div>
          </div>

          {heroImage.src && (
            <div className="lg:col-span-6">
              <div className="card-elevated overflow-hidden p-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-mist">
                  <SafeImage
                    src={heroImage.src}
                    alt={heroImage.alt}
                    width={heroImage.width}
                    height={heroImage.height}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Four Key Numbers */}
      <section
        aria-label="Key Energy Savings Highlights"
        className="border-b border-border bg-mist py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-[1200px] gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {keyStats.map((stat) => (
            <div key={stat.label} className="card-elevated p-6">
              <div className="font-heading text-3xl font-bold text-primary sm:text-4xl">
                <AnimatedCounter
                  prefix={stat.prefix}
                  value={stat.value}
                  suffix={stat.suffix}
                />
              </div>
              <div className="mt-2 text-base font-semibold text-ink">
                {stat.label}
              </div>
              <p className="mt-1 text-sm text-body">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. What We Do (2 Cards) */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              What We Do
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Humidification &amp; RO Water Systems
            </h2>
          </MotionSection>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="card-elevated flex flex-col justify-between p-7">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-primary">
                  <Droplets className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink">
                  HUMIFOGG Humidification Systems
                </h3>
                <p className="mt-2 text-base text-body">
                  Direct fogging and plant modification systems saving up to 90%
                  power.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/humidification/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Explore Humidification</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="card-elevated flex flex-col justify-between p-7">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-primary">
                  <ShieldCheck className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink">
                  Classic RO Water Purifiers
                </h3>
                <p className="mt-2 text-base text-body">
                  Water Guard RO plants from 10 to 2,000 L/h for mills and homes.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/ro-plants/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Explore Classic RO</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. See HUMIFOGG in action */}
      <section className="border-y border-border bg-subtle py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="card-elevated overflow-hidden p-2">
              <SiteVideoPlayer
                src="/videos/fogging-ceiling-mill.mp4"
                poster="/videos/fogging-ceiling-mill-poster.webp"
                title="Fog from ceiling nozzle lines in a textile mill"
                orientation="landscape"
              />
              <p className="px-3 py-2 text-xs font-medium text-body">
                Fog from ceiling nozzle lines in a textile mill
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              HUMIFOGG In Action
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              See HUMIFOGG in action
            </h2>
            <ul className="mt-6 space-y-3">
              {[
                "Fine mist from the ceiling lines",
                "No wet floors",
                "Humidity held at the set level",
              ].map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-base font-medium text-ink"
                >
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/contact/"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:bg-primary-hover"
              >
                <span>Get a Free Site Survey</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works (4 Steps) */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Process
          </p>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
            How It Works
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((item, idx) => {
              const Icon = stepIcons[idx] || Settings;
              return (
                <div key={item.step} className="card-elevated p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-primary">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span className="text-sm font-bold text-primary">
                      0{item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm text-body">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Conventional vs HUMIFOGG (5-Row Comparison) */}
      <section className="border-y border-border bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Comparison
          </p>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
            Conventional Plant vs HUMIFOGG
          </h2>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-mist text-xs uppercase tracking-wider text-ink">
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Feature
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-body">
                    Conventional Plant
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-primary">
                    HUMIFOGG Direct Fogging
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="even:bg-subtle/50">
                    <th scope="row" className="px-6 py-4 font-semibold text-ink">
                      {row.feature}
                    </th>
                    <td className="px-6 py-4 text-body">
                      <span className="inline-flex items-center gap-2">
                        <XCircle
                          className="h-4 w-4 shrink-0 text-body/70"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{row.conventional}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-ink">
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-primary"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{row.humifogg}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. Where We Work (Icon Row) */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Where We Work
          </p>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
            Textile Mill Departments
          </h2>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {textileDepartments.map((dept, idx) => {
              const Icon = deptIcons[idx] || Factory;
              return (
                <div
                  key={dept.name}
                  className="card-elevated flex items-center gap-3 p-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-primary">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <span className="text-sm font-bold text-ink">{dept.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. About in 3 Lines */}
      <section className="border-y border-border bg-mist py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="card-elevated flex flex-col justify-between gap-6 p-7 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-primary">
                  <Sparkles className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-ink sm:text-2xl">
                  {siteConfig.companyName} ({siteConfig.secondaryName})
                </h2>
              </div>
              <p className="mt-3 text-base leading-relaxed text-body">
                Coimbatore-based pioneers in power-saving ultra-fogging nozzles
                and high-pressure pumps for textile mills. We supply, install,
                and maintain the full package: nozzles, pumps, water treatment,
                and automation.
              </p>
            </div>
            <Link
              href="/gallery/"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-primary bg-surface px-5 text-sm font-semibold text-primary transition hover:bg-subtle"
            >
              <span>View Photos &amp; Videos</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. 5 FAQs */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            FAQ
          </p>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
            Common Questions
          </h2>
          <div className="mt-8">
            <FaqAccordionClient items={faqItems} />
          </div>
        </div>
      </section>

      {/* 10. Automatic Nozzle Showcase (hidden until >= 3 real/nozzle-*.webp exist) */}
      {realNozzles.length >= 3 && (
        <section className="border-t border-border bg-subtle py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Nozzles
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Ultra-Fogging Nozzles
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {realNozzles.map((nozzle) => (
                <figure key={nozzle.id} className="card-elevated overflow-hidden">
                  <div className="relative aspect-square w-full bg-surface">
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
          </div>
        </section>
      )}

      {/* 11. CTA Band */}
      <CtaBand
        eyebrow="Next Step"
        heading="Get a Free Site Survey"
        description="Contact our Coimbatore engineering team for sizing, power savings, and a quotation."
      />
    </>
  );
}
