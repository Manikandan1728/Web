"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Film, X } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/data/gallery";
import { SafeImage } from "./SafeImage";
import { SiteVideoPlayer } from "./SiteVideoPlayer";

export function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number, triggerEl: HTMLButtonElement) => {
    returnFocusRef.current = triggerEl;
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      returnFocusRef.current?.focus();
    });
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
        return;
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], video[controls], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter gallery by category"
        className="flex flex-wrap gap-2"
      >
        {galleryCategories.map((category) => {
          const selected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
              className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? "bg-primary text-surface shadow-sm"
                  : "border border-border bg-surface text-body hover:bg-mist hover:text-primary"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Unified Photo & Video Grid */}
      <div className="mt-8 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => (
          <figure
            key={item.id}
            className="card-elevated group flex flex-col overflow-hidden"
          >
            {item.kind === "image" ? (
              <button
                type="button"
                onClick={(e) => openLightbox(idx, e.currentTarget)}
                aria-label={`Open ${item.caption} in lightbox`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-subtle text-left"
              >
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface/95 text-ink shadow-sm opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="absolute bottom-3 left-3 rounded-full border border-border bg-surface/95 px-3 py-0.5 text-xs font-semibold text-primary">
                  {item.category}
                </span>
              </button>
            ) : (
              <div className="relative flex flex-1 items-center justify-center bg-subtle p-3">
                <div
                  className={
                    item.orientation === "portrait"
                      ? "mx-auto w-full max-w-[240px]"
                      : "w-full"
                  }
                >
                  <SiteVideoPlayer
                    src={item.src}
                    poster={item.poster || ""}
                    title={item.caption}
                    orientation={item.orientation || "landscape"}
                  />
                </div>
                <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-border bg-surface/95 px-2.5 py-0.5 text-xs font-semibold text-primary">
                  <Film className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>{item.category}</span>
                </span>
              </div>
            )}

            <figcaption className="flex items-center justify-between gap-3 p-4 sm:p-5">
              <span className="text-sm font-semibold text-ink">{item.caption}</span>
              {item.kind === "video" && (
                <button
                  type="button"
                  onClick={(e) => openLightbox(idx, e.currentTarget)}
                  aria-label={`Open video ${item.caption} in lightbox`}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface px-3 text-xs font-semibold text-primary transition hover:bg-mist"
                >
                  <Expand className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Expand</span>
                </button>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal (supports both Photos and Videos) */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (delta > 50) showPrev();
            if (delta < -50) showNext();
            touchStartX.current = null;
          }}
        >
          <div
            ref={modalRef}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-surface text-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/95 text-ink shadow-md hover:bg-mist"
            >
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            {activeItem.kind === "image" ? (
              <div className="relative aspect-[16/10] w-full bg-subtle">
                <SafeImage
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={1400}
                  height={875}
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <div className="flex max-h-[72vh] w-full items-center justify-center bg-ink p-4">
                <video
                  key={activeItem.src}
                  src={activeItem.src}
                  poster={activeItem.poster}
                  controls
                  autoPlay
                  playsInline
                  loop
                  aria-label={activeItem.caption}
                  className={
                    activeItem.orientation === "portrait"
                      ? "max-h-[65vh] w-full max-w-[360px] rounded-xl bg-ink object-contain"
                      : "aspect-video max-h-[65vh] w-full max-w-[1000px] rounded-xl bg-ink object-contain"
                  }
                />
              </div>
            )}

            <div className="flex items-center justify-between gap-4 border-t border-border p-4 sm:p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {activeItem.category} · {lightboxIndex + 1} /{" "}
                  {filteredItems.length}
                </p>
                <h2 className="mt-1 text-base font-bold text-ink sm:text-lg">
                  {activeItem.caption}
                </h2>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous item"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-ink hover:bg-mist"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next item"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-ink hover:bg-mist"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
