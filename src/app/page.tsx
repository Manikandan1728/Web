import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Compass,
  Droplets,
  Factory,
  Gauge,
  Layers,
  Leaf,
  MapPin,
  Package,
  Phone,
  Settings,
  ShieldCheck,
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
import {
  getImageAsset,
  getRealNozzlePhotos,
  getRealRoPhotos,
  getRealVideos,
} from "@/data/images";
import { buildFaqJsonLd, buildProductJsonLd, createPageMetadata } from "@/lib/seo";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordionClient } from "@/components/FaqAccordionClient";
import { JsonLd } from "@/components/JsonLd";
import { MotionSection } from "@/components/MotionSection";
import { RoShowcaseGallery } from "@/components/RoShowcaseGallery";
import { SafeImage } from "@/components/SafeImage";
import { HeroVideoPreviewCard } from "@/components/SiteVideoPlayer";
import { WatchItWorkSection } from "@/components/WatchItWorkSection";

export const metadata = createPageMetadata({
  title: `${siteConfig.companyName} | ${siteConfig.tagline}`,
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
  const pumpImage = getImageAsset("pump-01");
  const realNozzles = getRealNozzlePhotos();
  const realRoPhotos = getRealRoPhotos();
  const realVideos = getRealVideos();
  const fogVideo =
    realVideos.find((v) => v.id === "fogging-ceiling-mill") || realVideos[0];

  return (
    <>
      <JsonLd
        data={buildProductJsonLd({
          name: "HUMIFOGG Direct Humidification System",
          description: siteConfig.positioningLine,
          image: pumpImage.src || "/og-image.png",
          path: "/humidification/",
          brand: siteConfig.humidificationBrand,
        })}
      />
      <JsonLd data={buildFaqJsonLd(faqItems)} />

      {/* 1. Hero (Left text + Right rounded video poster card with Play button) */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-surface via-surface to-mist pb-16 pt-[calc(var(--header-h)+24px)] lg:pb-24">
        <div
          aria-hidden="true"
          className="mist-layer-1 pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="mist-layer-2 pointer-events-none absolute -bottom-16 right-8 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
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
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:-translate-y-0.5 hover:bg-primary-hover active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Get a Free Site Survey</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>

                <a
                  href={siteConfig.phones[0].href}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-primary bg-surface px-5 text-sm font-semibold text-primary transition hover:bg-mist active:scale-[0.98]"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Call {siteConfig.phones[0].short}</span>
                </a>
              </div>

              <p className="mt-6 text-xs font-medium text-body">
                GSTIN registered | Coimbatore | Textile mills and RO plants
              </p>
            </div>

            {fogVideo && (
              <div className="lg:col-span-6">
                <HeroVideoPreviewCard
                  src={fogVideo.src}
                  poster={fogVideo.poster}
                  title={fogVideo.title}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Key Numbers Band (thin dividers) */}
      <section
        aria-label="Key Energy Savings Highlights"
        className="border-b border-border bg-mist py-12 lg:py-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface shadow-sm sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {keyStats.map((stat) => (
              <div key={stat.label} className="p-6 sm:p-7">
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
        </div>
      </section>

      {/* 3. Services Bento Grid (2 Large + 2 Small Cards) */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Solutions
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Humidification &amp; RO Systems
            </h2>
          </MotionSection>

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            {/* Large Card 1 */}
            <MotionSection className="md:col-span-7">
              <article className="card-elevated flex h-full flex-col justify-between bg-mist/40 p-7">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-primary shadow-sm">
                    <Droplets className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-ink sm:text-2xl">
                    Direct Humidification Systems
                  </h3>
                  <p className="mt-2 text-base text-body">
                    Ultra-fogging overhead nozzles saving up to 90% power with no
                    plant room or air ducts.
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href="/humidification/#direct-humidification"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <span>Explore Direct Humidification</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </MotionSection>

            {/* Large Card 2 */}
            <MotionSection delay={0.05} className="md:col-span-5">
              <article className="card-elevated flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-primary">
                    <ShieldCheck className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-ink sm:text-2xl">
                    Classic RO Purifiers
                  </h3>
                  <p className="mt-2 text-base text-body">
                    Water Guard RO plants from 10 to 2,000 L/h for safe drinking
                    and low-TDS feed water.
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href="/ro-plants/"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <span>View RO Plants</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </MotionSection>

            {/* Small Card 3 */}
            <MotionSection delay={0.08} className="md:col-span-6">
              <article className="card-elevated flex h-full flex-col justify-between p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-primary">
                    <Wrench className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-ink">
                      Plant Modification Retrofits
                    </h3>
                    <p className="mt-1 text-sm text-body">
                      Upgrade supply chambers for up to 70% pump saving and lower
                      fan load.
                    </p>
                  </div>
                </div>
                <div className="mt-4 pl-[60px]">
                  <Link
                    href="/humidification/#plant-modification"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <span>Explore Retrofits</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </MotionSection>

            {/* Small Card 4 */}
            <MotionSection delay={0.1} className="md:col-span-6">
              <article className="card-elevated flex h-full flex-col justify-between p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-primary">
                    <Gauge className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-ink">
                      Nozzles, Pumps &amp; ±1% Control
                    </h3>
                    <p className="mt-1 text-sm text-body">
                      High-pressure pump units, pre-filtration, and digital zone
                      controllers.
                    </p>
                  </div>
                </div>
                <div className="mt-4 pl-[60px]">
                  <Link
                    href="/humidification/#nozzles-and-pumps"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <span>Explore Hardware</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </MotionSection>
          </div>
        </div>
      </section>

      {/* 4. Watch It Work (Main Player + 3-Video Thumbnail Switcher) */}
      <section className="border-y border-border bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              HUMIFOGG Footage
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Watch It Work
            </h2>
            <p className="mt-2 text-base text-body">
              Fine mist from ceiling lines, zero wet floors, and steady hall
              humidity.
            </p>
          </div>

          <div className="mt-10">
            <WatchItWorkSection videos={realVideos} />
          </div>
        </div>
      </section>

      {/* 5. Classic RO Band (1 large + 2 small photos next to 3 benefits) */}
      {realRoPhotos.length > 0 && (
        <section className="bg-surface py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <RoShowcaseGallery photos={realRoPhotos} />
              </div>

              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {siteConfig.roBrand}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                  Classic RO Water Plants
                </h2>
                <p className="mt-3 text-base text-body">
                  Water Guard RO purification units from 10 to 2,000 litres per
                  hour.
                </p>
                <ul className="mt-5 space-y-3">
                  {[
                    "Removes dissolved salts, bacteria, and hardness",
                    "Chemical-free purification without bleaching powder",
                    "Safe drinking water and low-TDS fogging feed",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Link
                    href="/ro-plants/"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:-translate-y-0.5 hover:bg-primary-hover active:translate-y-0 active:scale-[0.98]"
                  >
                    <span>View RO Plants</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. How It Works (Horizontal Timeline Desktop / Vertical Mobile) */}
      <section className="border-y border-border bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Process
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              How It Works
            </h2>
          </MotionSection>

          <div className="relative mt-12">
            {/* Desktop connecting line */}
            <div
              aria-hidden="true"
              className="absolute left-10 right-10 top-6 hidden h-0.5 bg-border lg:block"
            />
            {/* Mobile vertical connecting line */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-6 top-6 w-0.5 bg-border lg:hidden"
            />

            <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
              {howItWorksSteps.map((item, idx) => {
                const Icon = stepIcons[idx] || Settings;
                return (
                  <MotionSection key={item.step} delay={idx * 0.05}>
                    <div className="relative flex items-start gap-4 lg:flex-col lg:gap-4">
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-surface font-heading text-sm font-bold text-primary shadow-sm">
                        0{item.step}
                      </div>
                      <div className="card-elevated flex-1 p-5 lg:w-full">
                        <Icon
                          className="h-5 w-5 text-primary"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <h3 className="mt-3 text-base font-bold text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-body">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </MotionSection>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Conventional vs HUMIFOGG (Two Side-by-Side Cards with Check & Cross Icons) */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Comparison
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Conventional Plant vs HUMIFOGG
            </h2>
          </MotionSection>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="card-elevated p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-body">
                Traditional Setup
              </p>
              <h3 className="mt-1 text-xl font-bold text-ink">
                Conventional Plant
              </h3>
              <ul className="mt-5 divide-y divide-border">
                {comparisonRows.map((row) => (
                  <li key={row.feature} className="flex items-start gap-3 py-3.5">
                    <XCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-error"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-body">
                        {row.feature}
                      </span>
                      <span className="text-sm font-medium text-ink">
                        {row.conventional}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-elevated border-primary/40 bg-mist/40 p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Power-Saving System
              </p>
              <h3 className="mt-1 text-xl font-bold text-ink">
                HUMIFOGG Direct Fogging
              </h3>
              <ul className="mt-5 divide-y divide-border">
                {comparisonRows.map((row) => (
                  <li key={row.feature} className="flex items-start gap-3 py-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-primary">
                        {row.feature}
                      </span>
                      <span className="text-sm font-semibold text-ink">
                        {row.humifogg}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Where We Work (Icon Row) */}
      <section className="border-t border-border bg-subtle py-14 lg:py-16">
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

      {/* 9. Verified Trust Strip (GSTIN, Address, Phone, Hours) */}
      <section
        aria-label="Verified Business Details"
        className="border-y border-border bg-mist py-10"
      >
        <div className="mx-auto grid max-w-[1200px] gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                GSTIN Registered
              </p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-ink tabular-nums">
                {siteConfig.gstin}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Coimbatore Office
              </p>
              <p className="mt-0.5 text-xs font-medium text-ink">
                {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
                {siteConfig.address.city} - {siteConfig.address.postalCode}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Direct Line
              </p>
              <a
                href={siteConfig.phones[0].href}
                className="mt-0.5 block text-sm font-semibold text-ink hover:text-primary hover:underline"
              >
                {siteConfig.phones[0].display}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Working Hours
              </p>
              <p className="mt-0.5 text-xs font-medium text-ink">
                {siteConfig.hours.display}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. 5 FAQs */}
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

      {/* 11. Automatic Nozzle Showcase (hidden until >= 3 real/nozzle-*.webp exist) */}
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

      {/* 12. CTA Band */}
      <CtaBand
        eyebrow="Next Step"
        heading="Get a Free Site Survey"
        description="Contact our Coimbatore engineering team for sizing, power savings, and a quotation."
      />
    </>
  );
}
