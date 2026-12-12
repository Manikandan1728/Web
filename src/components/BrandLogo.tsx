import Link from "next/link";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  asLink?: boolean;
}

export function BrandLogo({ asLink = true }: BrandLogoProps) {
  const lockup = (
    <span className="inline-flex items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.svg"
        alt={`${siteConfig.companyName} (${siteConfig.secondaryName})`}
        width={220}
        height={54}
        className="h-12 w-auto sm:h-[52px]"
      />
    </span>
  );

  if (!asLink) {
    return lockup;
  }

  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-primary"
      aria-label={`${siteConfig.companyName} (${siteConfig.secondaryName}) — Home`}
    >
      {lockup}
    </Link>
  );
}
