"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 text-center text-body">
        <div className="max-w-lg rounded-2xl border border-border bg-surface p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Application Error
          </p>
          <h1 className="mt-2 text-2xl font-bold text-ink">
            Something went wrong
          </h1>
          <p className="mt-3 text-base text-body">
            Please refresh the page or return to the Classic Fogg &amp; Aircool
            Systems home page.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-surface hover:bg-primary-hover"
            >
              Retry
            </button>
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-primary bg-surface px-6 text-sm font-semibold text-primary hover:bg-mist"
            >
              Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
