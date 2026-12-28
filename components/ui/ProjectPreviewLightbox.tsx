"use client";

import React, { useEffect, useId, useRef } from "react";
import Image from "next/image";

export interface ProjectPreviewLightboxProps {
  src: string;
  alt: string;
  title: string;
  previewLabel: string;
  closeLabel: string;
}

export default function ProjectPreviewLightbox({
  src,
  alt,
  title,
  previewLabel,
  closeLabel,
}: ProjectPreviewLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.setAttribute("closedby", "any");

    if ("closedBy" in HTMLDialogElement.prototype) {
      return;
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
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const openDialog = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-label={`${previewLabel}: ${title}`}
        className="group/preview relative block w-full min-w-0 overflow-hidden rounded-xl border border-gold/20 bg-navy-dark/80 shadow-md shadow-navy-dark/60 transition-all duration-300 hover:border-gold/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-zoom-in text-start"
      >
        <div className="relative aspect-[2545/1279] w-full overflow-hidden bg-navy-dark">
          <Image
            src={src}
            alt={alt}
            width={2545}
            height={1279}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 560px"
            className="block h-full w-full object-cover object-top transition-transform duration-500 group-hover/preview:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover/preview:opacity-95"
          />
          <span className="pointer-events-none absolute bottom-2.5 end-2.5 inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-navy-dark/90 px-3 py-1 text-[11px] font-semibold text-gold-light backdrop-blur-md transition-colors group-hover/preview:border-gold/60 group-hover/preview:text-white">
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

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[min(94vw,72rem)] max-h-[90dvh] rounded-2xl border border-gold/25 bg-navy-dark/95 p-0 text-white shadow-2xl shadow-black/80 backdrop:bg-navy-dark/85 backdrop:backdrop-blur-md open:flex flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-navy-light/30 px-4 py-3 sm:px-6">
          <h1
            id={titleId}
            className="text-sm sm:text-base font-bold text-white truncate min-w-0"
          >
            {title}
          </h1>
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

        <div className="overflow-auto p-3 sm:p-5">
          <div className="relative aspect-[2545/1279] w-full overflow-hidden rounded-xl border border-gold/15 bg-navy-dark">
            <Image
              src={src}
              alt={alt}
              width={2545}
              height={1279}
              sizes="95vw"
              className="block h-full w-full object-contain"
            />
          </div>
        </div>
      </dialog>
    </>
  );
}
