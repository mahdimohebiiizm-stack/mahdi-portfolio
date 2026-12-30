"use client";

import React from "react";
import {
  OPEN_PROJECT_GALLERY_EVENT,
  type OpenProjectGalleryDetail,
} from "@/components/ui/ProjectGalleryLightbox";

export interface ProjectGalleryTriggerProps {
  galleryId: string;
  slideIndex?: number;
  label: string;
  icon: "gallery" | "certificate";
  className?: string;
}

export default function ProjectGalleryTrigger({
  galleryId,
  slideIndex = 0,
  label,
  icon,
  className = "",
}: ProjectGalleryTriggerProps) {
  const handleClick = () => {
    const detail: OpenProjectGalleryDetail = { galleryId, slideIndex };
    window.dispatchEvent(
      new CustomEvent<OpenProjectGalleryDetail>(OPEN_PROJECT_GALLERY_EVENT, {
        detail,
      })
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`cursor-pointer ${className}`.trim()}
    >
      {icon === "certificate" ? (
        <svg
          className="w-4 h-4 text-cyan-300 shrink-0 group-hover/demo:scale-110 transition-transform duration-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
          />
        </svg>
      ) : (
        <svg
          className="w-4 h-4 text-emerald-400 shrink-0 group-hover/demo:scale-110 transition-transform duration-300"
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
      )}
      <span className="truncate">{label}</span>
    </button>
  );
}
