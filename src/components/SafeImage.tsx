"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Droplets } from "lucide-react";

interface SafeImageProps extends Omit<ImageProps, "src" | "onError"> {
  src: string | null | undefined;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  className = "",
  priority,
  ...rest
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center border border-border bg-gradient-to-br from-mist via-surface to-subtle p-6 text-center text-ink ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-primary">
          <Droplets className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <span className="max-w-xs text-sm font-medium text-body">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      loading={priority ? undefined : "lazy"}
      onError={() => setHasError(true)}
      {...rest}
    />
  );
}
