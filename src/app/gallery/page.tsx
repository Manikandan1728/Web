import { buildBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { GalleryClient } from "@/components/GalleryClient";
import { JsonLd } from "@/components/JsonLd";

export const metadata = createPageMetadata({
  title: "Gallery",
  description:
    "View HUMIFOGG textile mill ceiling fogging videos, nozzle line installations, high-pressure pump unit, and Classic RO plant installations.",
  path: "/gallery/",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Gallery", href: "/gallery/" },
        ])}
      />
      <section className="border-b border-border bg-mist py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Gallery", href: "/gallery/" }]} />
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Photos &amp; Videos
          </p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
            Equipment &amp; Site Gallery
          </h1>
          <p className="mt-3 max-w-2xl text-base text-body sm:text-lg">
            Verified HUMIFOGG videos, high-pressure pump unit, and Classic RO
            plant installations.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <GalleryClient />
        </div>
      </section>

      <CtaBand
        eyebrow="Free Survey"
        heading="Looking for the Right Industrial Solution?"
        description="Book a site visit or request equipment pricing from our Coimbatore team."
        primaryLabel="Request a Quote"
        showWhatsapp
      />
    </>
  );
}
