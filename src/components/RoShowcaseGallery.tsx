"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { RealPhotoAsset } from "@/data/images";
import { SafeImage } from "./SafeImage";

interface RoShowcaseGalleryProps {
  photos: RealPhotoAsset[];
  priorityHero?: boolean;
}

export function RoShowcaseGallery({
  photos,
  priorityHero = false,
}: RoShowcaseGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);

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
      if (prev === null || photos.length === 0) return null;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev + 1) % photos.length;
    });
  }, [photos.length]);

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
          'button, [href], [tabindex]:not([tabindex="-1"])'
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

  if (photos.length === 0) return null;

  const primary = photos[0];
  const secondary = photos.slice(1, 3);
  const extra = photos.slice(3);
  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <div>
      {/* Desktop Hero Grid: 1 large left + 2 thumbnails right */}
      <div className="hidden gap-4 md:grid md:grid-cols-12">
        <div className={secondary.length > 0 ? "md:col-span-8" : "md:col-span-12"}>
          <button
            type="button"
            onClick={(e) => openLightbox(0, e.currentTarget)}
            aria-label={`Open ${primary.caption} (photo 1 of ${photos.length}) in lightbox`}
            className="card-elevated group relative block h-full w-full overflow-hidden p-2 text-left"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-subtle">
              <SafeImage
                src={primary.src}
                alt={primary.alt}
                width={primary.width}
                height={primary.height}
                priority={priorityHero}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface/95 text-ink shadow-sm transition group-hover:bg-mist group-hover:text-primary">
                <Expand className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </div>
            <p className="px-2 pt-2.5 pb-1 text-sm font-semibold text-ink">
              {primary.caption}
            </p>
          </button>
        </div>

        {secondary.length > 0 && (
          <div className="flex flex-col justify-between gap-4 md:col-span-4">
            {secondary.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={(e) => openLightbox(idx + 1, e.currentTarget)}
                aria-label={`Open ${photo.caption} (photo ${idx + 2} of ${photos.length}) in lightbox`}
                className="card-elevated group relative block w-full overflow-hidden p-2 text-left"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-subtle">
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface/95 text-ink shadow-sm opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>
                <p className="px-2 pt-2 pb-0.5 text-xs font-semibold text-ink">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Extra Desktop Thumbnails if > 3 real RO photos exist */}
      {extra.length > 0 && (
        <div className="mt-4 hidden gap-4 md:grid md:grid-cols-3">
          {extra.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={(e) => openLightbox(idx + 3, e.currentTarget)}
              aria-label={`Open ${photo.caption} (photo ${idx + 4} of ${photos.length}) in lightbox`}
              className="card-elevated group overflow-hidden p-2 text-left"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-subtle">
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <p className="px-2 pt-2 text-xs font-semibold text-ink">{photo.caption}</p>
            </button>
          ))}
        </div>
      )}

      {/* Mobile Swipeable Carousel */}
      <div
        aria-label="Classic RO installation photos"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:hidden"
      >
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={(e) => openLightbox(idx, e.currentTarget)}
            aria-label={`Open ${photo.caption} (photo ${idx + 1} of ${photos.length}) in lightbox`}
            className="card-elevated w-[84%] shrink-0 snap-start overflow-hidden p-2 text-left"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-subtle">
              <SafeImage
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                priority={priorityHero && idx === 0}
                className="h-full w-full object-cover"
              />
              <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface/95 text-ink shadow-sm">
                <Expand className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </div>
            <p className="px-2 pt-2 pb-1 text-xs font-semibold text-ink">
              {photo.caption}
            </p>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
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

            <div className="relative aspect-[4/3] max-h-[72vh] w-full bg-subtle">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-border p-4 sm:p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Classic RO · {lightboxIndex + 1} / {photos.length}
                </p>
                <p className="mt-0.5 text-base font-bold text-ink">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-ink hover:bg-mist"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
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
