"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Play } from "lucide-react";

interface SiteVideoPlayerProps {
  src: string;
  poster: string;
  title: string;
  orientation: "landscape" | "portrait";
  className?: string;
}

const subscribeReducedMotion = (callback: () => void) => {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () => {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

const getReducedMotionServerSnapshot = () => false;

export function SiteVideoPlayer({
  src,
  poster,
  title,
  orientation,
  className = "",
}: SiteVideoPlayerProps) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [manualPlay, setManualPlay] = useState(false);
  const [hasError, setHasError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const frameSizeClasses =
    orientation === "portrait"
      ? "mx-auto w-full max-w-[360px] aspect-[9/16]"
      : "w-full max-w-[1000px] aspect-video";

  // Auto-play only while the container is visible in viewport (when motion is allowed)
  useEffect(() => {
    if (prefersReducedMotion || hasError) return;
    const node = containerRef.current;
    const video = videoRef.current;
    if (!node || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Browser may defer muted autoplay until user interaction
          });
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion, hasError, manualPlay]);

  const showPosterOnly = hasError || (prefersReducedMotion && !manualPlay);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl border border-border bg-ink/95 ${frameSizeClasses} ${className}`}
    >
      {showPosterOnly ? (
        <div className="relative h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          {prefersReducedMotion && !hasError && (
            <div className="absolute inset-0 flex items-center justify-center bg-ink/30">
              <button
                type="button"
                onClick={() => setManualPlay(true)}
                aria-label={`Play video: ${title}`}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Play video
              </button>
            </div>
          )}
        </div>
      ) : (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          controls
          preload="none"
          poster={poster}
          aria-label={title}
          autoPlay={manualPlay}
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        >
          <source
            src={src}
            type="video/mp4"
            onError={() => setHasError(true)}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt={title}
            className="h-full w-full object-cover"
          />
        </video>
      )}
    </div>
  );
}
