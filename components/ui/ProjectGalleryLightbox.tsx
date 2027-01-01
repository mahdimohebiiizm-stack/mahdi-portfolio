"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import HighlightedText from "@/components/ui/HighlightedText";
import type { ProjectGallerySlide } from "@/lib/dictionary";

export const OPEN_PROJECT_GALLERY_EVENT = "open-project-gallery";

export interface OpenProjectGalleryDetail {
  galleryId: string;
  slideIndex?: number;
}

export interface ProjectGalleryLightboxProps {
  galleryId: string;
  slides: ProjectGallerySlide[];
  title: string;
  previewLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  isFeatured?: boolean;
  isBrightCover?: boolean;
}

export default function ProjectGalleryLightbox({
  galleryId,
  slides,
  title,
  previewLabel,
  closeLabel,
  prevLabel,
  nextLabel,
  isFeatured = false,
  isBrightCover = false,
}: ProjectGalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const totalSlides = slides.length;
  const safeIndex = totalSlides > 0 ? activeIndex % totalSlides : 0;
  const coverSlide = slides[0];
  const activeSlide = slides[safeIndex];

  const openDialog = useCallback(
    (startIndex = 0) => {
      if (totalSlides === 0) return;
      const bounded = Math.max(0, Math.min(startIndex, totalSlides - 1));
      setActiveIndex(bounded);
      setIsOpen(true);
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.showModal();
      }
    },
    [totalSlides]
  );

  const goPrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    const handleExternalOpen = (event: Event) => {
      const customEvent = event as CustomEvent<OpenProjectGalleryDetail>;
      if (customEvent.detail?.galleryId === galleryId) {
        openDialog(customEvent.detail.slideIndex ?? 0);
      }
    };

    window.addEventListener(OPEN_PROJECT_GALLERY_EVENT, handleExternalOpen);
    return () => {
      window.removeEventListener(
        OPEN_PROJECT_GALLERY_EVENT,
        handleExternalOpen
      );
    };
  }, [galleryId, openDialog]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.setAttribute("closedby", "any");

    const handleClose = () => {
      dialog.returnValue = "";
      setIsOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!dialog.open || totalSlides <= 1) return;
      const isRtl = window.getComputedStyle(dialog).direction === "rtl";

      if (event.key === "ArrowRight") {
        event.preventDefault();
        if (isRtl) {
          goPrev();
        } else {
          goNext();
        }
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        if (isRtl) {
          goNext();
        } else {
          goPrev();
        }
      } else if (event.key === "Home") {
        event.preventDefault();
        setActiveIndex(0);
      } else if (event.key === "End") {
        event.preventDefault();
        setActiveIndex(totalSlides - 1);
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("keydown", handleKeyDown);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("keydown", handleKeyDown);
      };
    }

    const isOutsideDialog = (event: PointerEvent): boolean => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutsideDialog(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutsideDialog(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("keydown", handleKeyDown);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [goNext, goPrev, totalSlides]);

  if (!coverSlide || !activeSlide) {
    return null;
  }

  const isCoverMobile =
    coverSlide.orientation === "mobile" ||
    coverSlide.height > coverSlide.width;
  const isCoverContain = coverSlide.fit === "contain";
  const isActiveMobile =
    activeSlide.orientation === "mobile" ||
    activeSlide.height > activeSlide.width;

  return (
    <>
      {/* 16:10 Dark-Framed Interactive Preview Thumbnail */}
      <button
        type="button"
        onClick={() => openDialog(0)}
        aria-label={`${previewLabel}: ${title}`}
        className={`group/preview relative block w-full min-w-0 overflow-hidden rounded-xl border bg-navy-dark/90 shadow-md shadow-navy-dark/60 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-zoom-in text-start ${
          isFeatured
            ? "border-gold/35 hover:border-gold/70 shadow-xl shadow-black/50"
            : "border-gold/20 hover:border-gold/50"
        }`}
      >
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden ${
            isCoverMobile
              ? "bg-navy-dark"
              : isCoverContain
              ? "bg-[#0d152a]"
              : "bg-navy-dark"
          }`}
        >
          <Image
            src={coverSlide.src}
            alt={coverSlide.alt}
            width={coverSlide.width}
            height={coverSlide.height}
            sizes={
              isFeatured
                ? "(max-width: 1024px) 100vw, 680px"
                : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 560px"
            }
            priority={isFeatured}
            className={`block h-full w-full duration-500 group-hover/preview:scale-[1.03] ${
              isBrightCover
                ? "brightness-[0.95] group-hover/preview:brightness-100 transition-[filter,transform]"
                : "transition-transform"
            } ${
              isCoverMobile
                ? "object-contain p-2 bg-navy-dark"
                : isCoverContain
                ? "object-contain p-2 bg-[#e8e8df]/95"
                : "object-cover object-top"
            }`}
          />
          {isBrightCover && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/15"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-navy-dark/15 to-transparent opacity-85 transition-opacity duration-300 group-hover/preview:opacity-95"
          />

          {/* Slide Count Badge (Top-Start: Top-Right in RTL, Top-Left in LTR) */}
          <span className="pointer-events-none absolute top-3 start-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy-dark/90 px-2.5 py-1 text-[11px] font-mono font-semibold text-slate-200 backdrop-blur-md">
            <svg
              className="h-3.5 w-3.5 text-gold shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <rect x="3" y="5" width="14" height="14" rx="2" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 3h12a2 2 0 012 2v12"
              />
            </svg>
            <bdi dir="ltr">1 / {totalSlides}</bdi>
          </span>

          {/* Localized Inspect CTA Pill */}
          <span className="pointer-events-none absolute bottom-2.5 end-2.5 inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-navy-dark/90 px-3 py-1 text-[11px] font-semibold text-gold-light backdrop-blur-md transition-colors group-hover/preview:border-gold/70 group-hover/preview:text-white">
            <svg
              className="h-3.5 w-3.5 text-gold shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15zM10.5 7.5v6M7.5 10.5h6"
              />
            </svg>
            <span>{previewLabel}</span>
          </span>
        </div>
      </button>

      {/* Native Accessible Multi-Slide Lightbox Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[min(95vw,76rem)] max-h-[92dvh] rounded-2xl border border-gold/25 bg-navy-dark/95 p-0 text-white shadow-2xl shadow-black/80 backdrop:bg-navy-dark/85 backdrop:backdrop-blur-md open:flex flex-col overflow-hidden"
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-navy-light/30 px-4 py-3 sm:px-6 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <h1
              id={titleId}
              className="text-sm sm:text-base font-bold text-white truncate min-w-0"
            >
              {title}
            </h1>
            <span
              dir="ltr"
              className="inline-flex items-center rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-xs font-mono font-semibold text-gold-light shrink-0"
            >
              {safeIndex + 1} / {totalSlides}
            </span>
          </div>

          <form method="dialog" className="shrink-0">
            <button
              type="submit"
              autoFocus
              aria-label={closeLabel}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 text-slate-200 transition-colors hover:border-gold/40 hover:bg-white/10 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </form>
        </div>

        {/* Main Viewport Stage with Prev/Next Controls */}
        <div className="relative flex-1 min-h-0 flex items-center justify-center px-3 sm:px-16 py-4 bg-navy-dark/80 overflow-hidden">
          {totalSlides > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label={prevLabel}
              className="absolute start-2 sm:start-4 top-1/2 -translate-y-1/2 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 bg-navy-dark/85 text-slate-200 backdrop-blur-md transition-all hover:border-gold/60 hover:bg-navy-light hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer shadow-lg"
            >
              <svg
                className="h-5 w-5 rtl:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}

          <div
            className={`relative flex items-center justify-center max-w-full ${
              isActiveMobile
                ? "rounded-2xl border border-gold/25 bg-navy/90 p-1.5 shadow-2xl"
                : "rounded-xl border border-gold/20 bg-navy-dark shadow-2xl overflow-hidden"
            }`}
          >
            {isOpen && (
              <Image
                key={activeSlide.src}
                src={activeSlide.src}
                alt={activeSlide.alt}
                width={activeSlide.width}
                height={activeSlide.height}
                sizes="92vw"
                className={`block w-auto max-w-full h-auto object-contain ${
                  isActiveMobile
                    ? "max-h-[54dvh] sm:max-h-[60dvh] rounded-xl"
                    : "max-h-[54dvh] sm:max-h-[60dvh]"
                }`}
              />
            )}
          </div>

          {totalSlides > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label={nextLabel}
              className="absolute end-2 sm:end-4 top-1/2 -translate-y-1/2 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 bg-navy-dark/85 text-slate-200 backdrop-blur-md transition-all hover:border-gold/60 hover:bg-navy-light hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer shadow-lg"
            >
              <svg
                className="h-5 w-5 rtl:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}
        </div>

        {/* Localized Caption & Thumbnail Strip Footer */}
        <div className="border-t border-white/10 bg-navy-light/25 px-4 py-3 sm:px-6 flex flex-col gap-3 shrink-0">
          <p className="text-xs sm:text-sm text-slate-200 text-center leading-relaxed max-w-4xl mx-auto">
            <HighlightedText text={activeSlide.caption} />
          </p>

          {isOpen && totalSlides > 1 && (
            <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
              {slides.map((slide, idx) => {
                const isActive = idx === safeIndex;
                const isThumbMobile =
                  slide.orientation === "mobile" || slide.height > slide.width;

                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${idx + 1} / ${totalSlides}: ${slide.alt}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative h-12 w-16 sm:h-14 sm:w-20 shrink-0 overflow-hidden rounded-lg border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                      isActive
                        ? "border-gold ring-2 ring-gold/40 opacity-100 scale-[1.03]"
                        : "border-white/15 opacity-60 hover:opacity-95 hover:border-gold/40"
                    } bg-navy-dark`}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      width={slide.width}
                      height={slide.height}
                      sizes="80px"
                      fetchPriority="low"
                      className={`block h-full w-full ${
                        isThumbMobile || slide.fit === "contain"
                          ? "object-contain p-0.5"
                          : "object-cover object-top"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
