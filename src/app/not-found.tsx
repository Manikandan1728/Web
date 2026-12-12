import Link from "next/link";
import { ArrowLeft, Droplets, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[780px] flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-24">
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-primary">
        <Droplets className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-xl text-base text-body">
        The link may be outdated or mistyped. Visit our main pages or call our
        Coimbatore team.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:bg-primary-hover"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/humidification/"
          className="inline-flex h-12 items-center justify-center rounded-xl border border-primary bg-surface px-5 text-sm font-semibold text-primary transition hover:bg-mist"
        >
          Humidification
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        <Link href="/ro-plants/" className="font-medium text-primary hover:underline">
          RO Plants
        </Link>
        <Link href="/gallery/" className="font-medium text-primary hover:underline">
          Gallery
        </Link>
        <Link href="/contact/" className="font-medium text-primary hover:underline">
          Contact
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4 border-t border-border pt-6 text-sm">
        {siteConfig.phones.map((phone) => (
          <a
            key={phone.display}
            href={phone.href}
            className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-primary"
          >
            <Phone className="h-4 w-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <span>{phone.display}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
