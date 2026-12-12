import type { Metadata } from "next";
import { isConfiguredValue, siteConfig, siteTodos } from "@/config/site";
import type { FaqItem } from "@/data/faq";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageSeoOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${siteConfig.siteUrl.replace(/\/$/, "")}${normalizedPath}`;
  const fullTitle = title.includes(siteConfig.companyName)
    ? title
    : `${title} | ${siteConfig.companyName}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "textile humidification Coimbatore",
      "fogging system for textile mills",
      "power saving humidification",
      "HUMIFOGG Systems",
      siteConfig.companyName,
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.companyName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${siteConfig.companyName} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}

export function buildLocalBusinessJsonLd() {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const payload: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.companyName,
    description: siteConfig.positioningLine,
    url: baseUrl,
    taxID: siteConfig.gstin,
    telephone: siteConfig.phones.map((p) => p.display),
    email: siteConfig.emails.map((e) => e.address),
    image: `${baseUrl}/og-image.png`,
    logo: `${baseUrl}/logo.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.schemaPostalCode,
      addressRegion: siteConfig.address.state,
      addressCountry: "IN",
    },
    openingHours: siteConfig.hours.schemaOrg,
    areaServed: "Coimbatore, Tiruppur, Erode, Salem, Karur, Tamil Nadu, India",
  };

  if (
    isConfiguredValue(siteTodos.geoLatitude) &&
    isConfiguredValue(siteTodos.geoLongitude)
  ) {
    payload.geo = {
      "@type": "GeoCoordinates",
      latitude: siteTodos.geoLatitude,
      longitude: siteTodos.geoLongitude,
    };
  }

  return payload;
}

export function buildProductJsonLd({
  name,
  description,
  image,
  path,
  brand,
}: {
  name: string;
  description: string;
  image: string;
  path: string;
  brand: string;
}) {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: image ? `${baseUrl}${image}` : `${baseUrl}/og-image.png`,
    url: `${baseUrl}${path}`,
    brand: {
      "@type": "Brand",
      name: brand,
    },
    manufacturer: {
      "@type": "Organization",
      name: siteConfig.companyName,
    },
  };
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export interface BreadcrumbEntry {
  name: string;
  href: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbEntry[]) {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.href}`,
    })),
  };
}
