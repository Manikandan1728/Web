import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { buildBreadcrumbJsonLd, type BreadcrumbEntry } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

interface BreadcrumbsProps {
  items: BreadcrumbEntry[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const fullList: BreadcrumbEntry[] = [{ name: "Home", href: "/" }, ...items];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(fullList)} />
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-body sm:text-sm">
          {fullList.map((item, idx) => {
            const isLast = idx === fullList.length - 1;
            return (
              <li key={item.href} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-body/70" strokeWidth={1.75} aria-hidden="true" />
                )}
                {isLast ? (
                  <span aria-current="page" className="font-semibold text-primary">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-body transition hover:text-primary hover:underline"
                  >
                    {idx === 0 && <Home className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />}
                    <span>{item.name}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
