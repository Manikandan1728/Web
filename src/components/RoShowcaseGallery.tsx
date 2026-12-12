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

  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <div>
      {/* Single-DOM Responsive Gallery:
          - Mobile (< md): horizontal swipeable carousel
          - Desktop (md+): 1 large left (col-span-8 row-span-2) + 2 stacked thumbnails right */}
      <div
        role="region"
        aria-label="Classic RO installation photos"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-12 md:overflow-visible md:pb-0"
      >
        {photos.map((photo, idx) => {
          const isPrimary = idx === 0;
          const isSecondary = idx === 1 || idx === 2;
          const desktopSpan = isPrimary
            ? photos.length > 1
              ? "md:col-span-8 md:row-span-2"
              : "md:col-span-12"
            : isSecondary
              ? "md:col-span-4"
              : "md:col-span-4";

          return (
            <button
              key={photo.id}
              type="button"
              onClick={(e) => openLightbox(idx, e.currentTarget)}
              aria-label={`Open ${photo.alt} (photo ${idx + 1} of ${photos.length}) in lightbox`}
              className={`card-elevated group relative flex w-[84%] shrink-0 snap-start flex-col overflow-hidden p-2 text-left md:w-full ${desktopSpan}`}
            >
              <div
                className={`relative w-full overflow-hidden rounded-xl bg-subtle ${
                  isPrimary ? "aspect-[4/3] md:flex-1" : "aspect-[4/3]"
                }`}
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  priority={priorityHero && isPrimary}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute right-2.5 top-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface/95 text-ink shadow-sm transition md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
              <p
                className={`px-2 pt-2 pb-0.5 font-semibold text-ink ${
                  isPrimary ? "text-xs md:text-sm" : "text-xs"
                }`}
              >
                {photo.caption}
              </p>
            </button>
          );
        })}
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
              className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/95 text-ink shadow-md hover:bg-mist"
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
