"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Loader2, Pause, Play, RotateCcw, VideoOff, X } from "lucide-react";

const ACTIVE_VIDEO_EVENT = "classic-fogg-video-activated";

interface SiteVideoPlayerProps {
  src: string;
  poster: string;
  title: string;
  orientation: "landscape" | "portrait";
  autoPlay?: boolean;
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
  autoPlay = false,
  className = "",
}: SiteVideoPlayerProps) {
  const instanceId = useId();
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const pausedByVisibilityRef = useRef(false);
  const wasPlayingBeforePauseRef = useRef(false);

  // Respect native low-res video sizes (portrait <= 360px, landscape <= 848px / <= 1000px max)
  const frameSizeClasses =
    orientation === "portrait"
      ? "mx-auto w-full max-w-[360px] aspect-[9/16]"
      : "mx-auto w-full max-w-[1000px] aspect-video";

  const playVideo = useCallback(async () => {
    const video = videoRef.current;
    if (!video || hasError) return;
    userPausedRef.current = false;
    pausedByVisibilityRef.current = false;
    setIsBuffering(true);
    try {
      window.dispatchEvent(
        new CustomEvent(ACTIVE_VIDEO_EVENT, { detail: instanceId })
      );
      await video.play();
    } catch {
      setIsBuffering(false);
    }
  }, [hasError, instanceId]);

  const pauseVideo = useCallback((byUser: boolean) => {
    const video = videoRef.current;
    if (!video) return;
    if (byUser) {
      userPausedRef.current = true;
      pausedByVisibilityRef.current = false;
    }
    if (!video.paused) {
      video.pause();
    }
  }, []);

  // Only one video plays at a time across the page
  useEffect(() => {
    const onAnotherVideoActivated = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail === instanceId) return;
      const video = videoRef.current;
      if (video && !video.paused) {
        video.pause();
      }
    };

    window.addEventListener(ACTIVE_VIDEO_EVENT, onAnotherVideoActivated);
    return () => {
      window.removeEventListener(ACTIVE_VIDEO_EVENT, onAnotherVideoActivated);
    };
  }, [instanceId]);

  // Optional modal/lightbox autoplay (disabled under prefers-reduced-motion)
  useEffect(() => {
    if (!autoPlay || prefersReducedMotion || hasError || userPausedRef.current) {
      return;
    }
    const timer = window.setTimeout(() => {
      void playVideo();
    }, 50);
    return () => window.clearTimeout(timer);
  }, [autoPlay, prefersReducedMotion, hasError, playVideo, retryCount]);

  // Visibility handling: pause while off-screen; resume only if it was playing and visitor did not pause it
  useEffect(() => {
    const node = containerRef.current;
    const video = videoRef.current;
    if (!node || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (!entry.isIntersecting) {
          if (!video.paused) {
            pausedByVisibilityRef.current = true;
            video.pause();
          }
        } else if (
          pausedByVisibilityRef.current &&
          !userPausedRef.current &&
          !prefersReducedMotion &&
          !hasError
        ) {
          pausedByVisibilityRef.current = false;
          void playVideo();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion, hasError, playVideo]);

  const handleControlClick = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void playVideo();
    } else {
      pauseVideo(true);
    }
  }, [playVideo, pauseVideo]);

  const handleRetry = useCallback(() => {
    setHasError(false);
    setIsPlaying(false);
    setIsBuffering(false);
    userPausedRef.current = false;
    setRetryCount((c) => c + 1);
    requestAnimationFrame(() => {
      const video = videoRef.current;
      if (!video) return;
      video.load();
      void playVideo();
    });
  }, [playVideo]);

  return (
    <div
      ref={containerRef}
      data-video-player=""
      className={`group relative overflow-hidden rounded-2xl border border-border bg-ink shadow-sm ${frameSizeClasses} ${className}`}
    >
      {hasError ? (
        <div className="relative h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt={title}
            className="h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/55 p-4 text-center">
            <VideoOff className="h-7 w-7 text-surface" strokeWidth={1.75} aria-hidden="true" />
            <p className="text-sm font-semibold text-surface">Video unavailable</p>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-surface shadow-md transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Retry</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <video
            key={`${src}-${retryCount}`}
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
            aria-label={title}
            onClick={() => {
              const video = videoRef.current;
              if (video && !video.paused) {
                pauseVideo(true);
              }
            }}
            onPlay={() => {
              wasPlayingBeforePauseRef.current = true;
              setIsPlaying(true);
              window.dispatchEvent(
                new CustomEvent(ACTIVE_VIDEO_EVENT, { detail: instanceId })
              );
            }}
            onPlaying={() => {
              setIsPlaying(true);
              setIsBuffering(false);
            }}
            onPause={() => {
              setIsPlaying(false);
              setIsBuffering(false);
            }}
            onEnded={() => {
              setIsPlaying(false);
              setIsBuffering(false);
            }}
            onWaiting={() => {
              if (wasPlayingBeforePauseRef.current) {
                setIsBuffering(true);
              }
            }}
            onCanPlay={() => {
              setIsBuffering(false);
            }}
            onError={() => {
              setHasError(true);
              setIsPlaying(false);
              setIsBuffering(false);
            }}
            className={`h-full w-full bg-ink object-cover ${
              isPlaying ? "cursor-pointer" : ""
            }`}
          >
            <source
              src={src}
              type="video/mp4"
              onError={() => {
                setHasError(true);
                setIsPlaying(false);
                setIsBuffering(false);
              }}
            />
          </video>

          {/* Buffering Spinner */}
          {isBuffering && (
            <div
              aria-live="polite"
              aria-label="Loading video"
              className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/25"
            >
              <Loader2
                className="h-9 w-9 animate-spin text-surface drop-shadow"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>
          )}

          {/* Single Play/Pause Control:
              - Paused/idle: centered large Play button
              - Playing: compact bottom-right Pause/Play button shown on hover or focus */}
          {!isPlaying ? (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/20 transition-opacity">
              <button
                type="button"
                data-video-control=""
                onClick={handleControlClick}
                aria-label={`Play video: ${title}`}
                className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface/95 text-primary shadow-xl ring-4 ring-white/30 transition duration-200 hover:scale-105 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface active:scale-95"
              >
                <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              data-video-control=""
              onClick={handleControlClick}
              aria-label={`Pause video: ${title}`}
              className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/95 text-ink opacity-0 shadow-md transition-opacity duration-150 hover:bg-mist hover:text-primary group-hover:opacity-100 focus:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-primary"
            >
              <Pause className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </>
      )}
    </div>
  );
}

interface HeroVideoPreviewCardProps {
  src: string;
  poster: string;
  title: string;
}

export function HeroVideoPreviewCard({
  src,
  poster,
  title,
}: HeroVideoPreviewCardProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const closeModal = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeModal]);

  return (
    <>
      <div className="card-elevated overflow-hidden p-2.5">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Play video: ${title}`}
          className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-ink text-left"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt={title}
            width={848}
            height={478}
            fetchPriority="high"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/15 to-transparent"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-surface/95 text-primary shadow-xl ring-4 ring-white/30 transition duration-200 group-hover:scale-110 group-active:scale-95">
              <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
            </span>
          </span>
          <span className="absolute bottom-3 left-3 right-3 rounded-lg bg-surface/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur">
            {title}
          </span>
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[848px] overflow-hidden rounded-2xl border border-border bg-surface p-2 shadow-2xl"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={closeModal}
              aria-label="Close video"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/95 text-ink shadow-md hover:bg-mist"
            >
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <SiteVideoPlayer
              key={src}
              src={src}
              poster={poster}
              title={title}
              orientation="landscape"
              autoPlay
              className="max-w-[848px] rounded-xl border-0 shadow-none"
            />
          </div>
        </div>
      )}
    </>
  );
}
