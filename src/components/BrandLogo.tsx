import Link from "next/link";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  asLink?: boolean;
}

export function BrandLogo({ asLink = true }: BrandLogoProps) {
  const lockup = (
    <span className="inline-flex shrink-0 items-center gap-2 text-left sm:gap-2.5">
      <svg
        viewBox="0 0 46 46"
        className="h-8 w-8 shrink-0 sm:h-10 sm:w-10"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="brandDropletGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0B2545" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <path
          d="M20 2C20 2 6 18.5 6 29.5C6 37.5 12.3 44 20 44C27.7 44 34 37.5 34 29.5C34 18.5 20 2 20 2Z"
          fill="url(#brandDropletGrad)"
        />
        <path
          d="M14.5 30C14.5 33.8 17 36.6 20 36.6"
          stroke="#EFF6FF"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="38.5" cy="17" r="2.2" fill="#0284C7" />
        <circle cx="42" cy="24" r="1.7" fill="#1D4ED8" opacity="0.85" />
        <circle cx="38" cy="30" r="1.4" fill="#0284C7" opacity="0.9" />
      </svg>

      <span
        aria-label={siteConfig.companyName}
        className="flex flex-col items-start justify-center leading-none"
      >
        <span className="whitespace-nowrap font-heading text-[15px] font-bold tracking-tight text-brand-red sm:text-lg">
          CLASSIC FOGG
          <span className="inline-block w-0 overflow-hidden whitespace-pre"> </span>
        </span>
        <span className="mt-0.5 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.13em] text-primary sm:text-[10.5px]">
          &amp; AIRCOOL SYSTEMS
        </span>
      </span>
    </span>
  );

  if (!asLink) {
    return lockup;
  }

  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-secondary"
      aria-label={`${siteConfig.companyName} - Home`}
    >
      {lockup}
    </Link>
  );
}
