"use client";

import Link from "next/link";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";

export default function AppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex max-w-[720px] flex-col items-center px-4 py-20 text-center sm:px-6">
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-primary">
        <AlertTriangle className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
        Unexpected Error
      </p>
      <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-4 text-base text-body">
        We couldn&apos;t load this section right now. Please try again or return
        to the home page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:bg-primary-hover"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Try Again</span>
        </button>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-primary bg-surface px-6 text-sm font-semibold text-primary transition hover:bg-mist"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
