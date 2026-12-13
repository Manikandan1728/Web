import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Compass,
  Cpu,
  Droplets,
  Factory,
  Gauge,
  Layers,
  MapPin,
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
    "Industrial humidification, ultra-fogging systems, and Classic RO water purification plants engineered in Coimbatore by Classic Fogg & Aircool Systems.",
  path: "/",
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
  const installVideo = realVideos.find(
    (v) => v.id === "nozzle-line-installation-portrait"
  );

  const solutions = [
    {
      title: "Industrial Humidification",
      badge: "Direct Fogging",
      description:
        "High-pressure overhead ultra-fogging nozzles maintaining mill humidity with up to 90% power savings.",
      application: "Spinning, weaving, knitting, and packing halls",
      href: "/humidification/#direct-humidification",
      ctaLabel: "Explore Direct Humidification",
      image: fogVideo?.poster || null,
      alt: "Overhead fogging lines operating in a textile mill",
      icon: Droplets,
    },
    {
      title: "RO Water Treatment Plants",
      badge: "Classic RO · 10–2,000 L/h",
      description:
        "Skid-mounted reverse osmosis systems reducing dissolved salts, hardness, bacteria, and viruses.",
      application: "Factories, offices, hostels, canteens, and humidification feed water",
      href: "/ro-plants/",
      ctaLabel: "Explore Classic RO Plants",
      image: realRoPhotos[2]?.src || realRoPhotos[0]?.src || null,
      alt: realRoPhotos[2]?.alt || "Classic RO plant installation",
      icon: ShieldCheck,
    },
    {
      title: "Industrial Fogging",
      badge: "Plant Modification",
      description:
        "Retrofit existing air-washer supply plants with ultra-fogging manifolds for up to 70% spray pump savings.",
      application: "Existing textile air-washer supply chambers",
      href: "/humidification/#plant-modification",
      ctaLabel: "Explore Plant Modification",
      image: installVideo?.poster || null,
      alt: "Nozzle line installation inside a textile department",
      icon: Sparkles,
    },
    {
      title: "Nozzles & Pumps",
      badge: "Core Hardware",
      description:
        "Fine-atomising fog nozzles and heavy-duty high-pressure pump skids engineered with pre-filtration.",
      application: "High-pressure mill mist manifolds and zone distribution",
      href: "/humidification/#nozzles-and-pumps",
      ctaLabel: "Explore Nozzles & Pumps",
      image: pumpImage.src,
      alt: pumpImage.alt,
      icon: Wrench,
    },
    {
      title: "Automation & Controllers",
      badge: "±1% RH Precision",
      description:
        "Automatic digital humidity sensing and zone switching to hold steady ambient conditions without waste.",
      application: "Shift-wide automatic humidity and temperature control",
      href: "/humidification/#automation",
      ctaLabel: "Explore Automation Systems",
      image: null,
      alt: "",
      icon: Cpu,
    },
  ];

  const strengths = [
    {
      title: "Energy-Saving Engineering",
      detail:
        "Direct ultra-fogging systems eliminate heavy fan and air-washer pump loads, cutting humidification power by up to 90%.",
    },
    {
      title: "Single-Source Complete Package",
      detail:
        "We handle site survey, nozzle layout design, high-pressure pumps, pre-treatment water filtration, automation, and service.",
    },
    {
      title: "Built for Real Industrial Feed Water",
      detail:
        "Nozzle skids pair with dedicated water treatment and Classic RO plants to protect membranes and prevent nozzle scaling.",
    },
  ];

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

      {/* 1. Industrial Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-surface via-surface to-mist py-14 lg:py-20">
        <div
          aria-hidden="true"
          className="mist-layer-1 pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-secondary/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="mist-layer-2 pointer-events-none absolute -bottom-16 right-8 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary shadow-sm">
                <Droplets className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  {siteConfig.humidificationBrand} · {siteConfig.roBrand}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[46px]">
                Engineering Smarter Humidification &amp; Water Purification
                Solutions.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-body sm:text-lg">
                Delivering reliable industrial humidification, advanced RO water
                treatment and customized engineering solutions for modern
                industries.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact/"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:-translate-y-0.5 hover:bg-primary-hover active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>

                <a
                  href="#solutions"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-primary bg-surface px-5 text-sm font-semibold text-primary transition hover:bg-mist active:scale-[0.98]"
                >
                  <span>Explore Our Solutions</span>
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-body">
                <span>GSTIN: {siteConfig.gstin}</span>
                <span aria-hidden="true">·</span>
                <span>Peelamedu, Coimbatore</span>
                <span aria-hidden="true">·</span>
                <a
                  href={siteConfig.phones[0].href}
                  className="font-semibold text-primary hover:underline"
                >
                  {siteConfig.phones[0].display}
                </a>
              </div>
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

      {/* 2. Verified Key Claims Strip */}
      <section className="border-b border-border bg-subtle py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface shadow-sm sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {keyStats.map((stat) => (
              <div key={stat.label} className="p-6 sm:p-7">
                <div className="font-heading text-3xl font-bold text-secondary sm:text-4xl">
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

      {/* 3. Trust Strip (Verified Credentials Only) */}
      <section
        aria-label="Verified Business Details"
        className="border-b border-border bg-surface py-8"
      >
        <div className="mx-auto grid max-w-[1200px] gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-start gap-3 rounded-xl border border-border bg-mist/50 p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                GSTIN Registered
              </p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-ink tabular-nums">
                {siteConfig.gstin}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-border bg-mist/50 p-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Coimbatore Office
              </p>
              <p className="mt-0.5 text-xs font-medium text-ink">
                {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
                {siteConfig.address.city} - {siteConfig.address.postalCode}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-border bg-mist/50 p-4">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Direct Engineering Line
              </p>
              <a
                href={siteConfig.phones[0].href}
                className="mt-0.5 block text-sm font-semibold text-ink hover:text-secondary hover:underline"
              >
                {siteConfig.phones[0].display}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-border bg-mist/50 p-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Working Hours
              </p>
              <p className="mt-0.5 text-xs font-medium text-ink">
                {siteConfig.hours.display}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Solutions Section (5 Core Industrial Solutions) */}
      <section id="solutions" className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Industrial Solutions
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Engineered Systems for Climate &amp; Water Control
            </h2>
            <p className="mt-2 max-w-2xl text-base text-body">
              Five specialized product groups covering textile humidification,
              supply plant retrofits, and multi-capacity RO purification.
            </p>
          </MotionSection>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((sol, idx) => {
              const Icon = sol.icon;
              return (
                <MotionSection key={sol.title} delay={idx * 0.04}>
                  <article className="card-elevated flex h-full flex-col overflow-hidden">
                    {sol.image ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-subtle">
                        <SafeImage
                          src={sol.image}
                          alt={sol.alt}
                          width={848}
                          height={530}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-3 top-3 rounded-lg bg-primary/90 px-2.5 py-1 text-[11px] font-semibold text-surface backdrop-blur-sm">
                          {sol.badge}
                        </span>
                      </div>
                    ) : (
                      <div className="flex aspect-[16/10] w-full flex-col justify-between border-b border-border bg-gradient-to-br from-primary to-primary-hover p-6 text-surface">
                        <span className="inline-flex w-fit rounded-lg bg-surface/15 px-2.5 py-1 text-[11px] font-semibold text-sky-200">
                          {sol.badge}
                        </span>
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface/10 text-sky-200">
                            <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                              Sensor Control
                            </p>
                            <p className="text-base font-bold text-surface">
                              Automatic ±1% RH Panels
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="text-xl font-bold text-ink">
                          {sol.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-body">
                          {sol.description}
                        </p>
                        <p className="mt-3 rounded-lg bg-mist px-3 py-2 text-xs text-ink">
                          <strong className="font-semibold text-primary">
                            Key application:
                          </strong>{" "}
                          {sol.application}
                        </p>
                      </div>

                      <div className="mt-5 pt-2">
                        <Link
                          href={sol.href}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline"
                        >
                          <span>{sol.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </MotionSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us + Conventional vs HUMIFOGG */}
      <section className="border-y border-border bg-subtle py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Why Choose Us
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              Practical Engineering Built for Industrial Duty
            </h2>
          </MotionSection>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {strengths.map((s) => (
              <div key={s.title} className="card-elevated p-6">
                <CheckCircle2
                  className="h-6 w-6 text-secondary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{s.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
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

            <div className="card-elevated border-secondary/30 bg-mist/60 p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Power-Saving System
              </p>
              <h3 className="mt-1 text-xl font-bold text-ink">
                HUMIFOGG Direct Fogging
              </h3>
              <ul className="mt-5 divide-y divide-border">
                {comparisonRows.map((row) => (
                  <li key={row.feature} className="flex items-start gap-3 py-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-secondary"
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

      {/* 6. Watch It Work (Video Switcher) */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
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

      {/* 7. Project Showcase (Real RO Photos + Pump Assembly) */}
      {realRoPhotos.length > 0 && (
        <section className="border-y border-border bg-mist/60 py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  Equipment &amp; Installations
                </p>
                <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                  Project Showcase
                </h2>
                <p className="mt-2 max-w-2xl text-base text-body">
                  Real photographs of our Classic RO purification plants and
                  high-pressure pump assemblies.
                </p>
              </div>
              <Link
                href="/gallery/"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-primary bg-surface px-4 text-sm font-semibold text-primary hover:bg-mist"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <RoShowcaseGallery photos={realRoPhotos} />
          </div>
        </section>
      )}

      {/* 8. How It Works */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Execution Process
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
              How It Works
            </h2>
          </MotionSection>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute left-10 right-10 top-6 hidden h-0.5 bg-border lg:block"
            />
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
                          className="h-5 w-5 text-secondary"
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

      {/* 9. Textile Mill Departments */}
      <section className="border-t border-border bg-subtle py-14 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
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

      {/* 10. FAQs */}
      <section className="border-t border-border bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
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

      {/* Automatic Nozzle Showcase (hidden until >= 3 real/nozzle-*.webp exist) */}
      {realNozzles.length >= 3 && (
        <section className="border-t border-border bg-subtle py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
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

      {/* 11. Final CTA Band */}
      <CtaBand
        eyebrow="Next Step"
        heading="Looking for the Right Industrial Solution?"
        description="Contact our Coimbatore engineering team for humidification surveys, retrofit sizing, or RO quotations."
        primaryLabel="Request a Quote"
        showWhatsapp
      />
    </>
  );
}
