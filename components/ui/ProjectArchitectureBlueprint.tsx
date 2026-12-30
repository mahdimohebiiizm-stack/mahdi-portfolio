import React from "react";
import type { ProjectBlueprintSpec } from "@/lib/dictionary";

export interface ProjectArchitectureBlueprintProps {
  spec: ProjectBlueprintSpec;
  badgeLabel: string;
}

export default function ProjectArchitectureBlueprint({
  spec,
  badgeLabel,
}: ProjectArchitectureBlueprintProps) {
  return (
    <div
      aria-label={spec.heading}
      className="relative block w-full min-w-0 overflow-hidden rounded-xl border border-gold/20 bg-navy-dark/95 shadow-md shadow-navy-dark/60"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden flex flex-col justify-between p-3.5 sm:p-4">
        {/* Subtle Architectural Blueprint Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(212,175,55,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -end-12 h-36 w-36 rounded-full bg-gold/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -start-12 h-36 w-36 rounded-full bg-emerald-500/10 blur-2xl"
        />

        {/* Top Blueprint Header */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-navy-dark/90 px-2.5 py-1 text-[11px] font-semibold text-gold-light backdrop-blur-md">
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
                d="M12 3l9 4.5-9 4.5-9-4.5L12 3zm0 9l9 4.5-9 4.5-9-4.5L12 12z"
              />
            </svg>
            <span>{badgeLabel}</span>
          </span>

          <span
            dir="ltr"
            className="text-[10px] font-mono uppercase tracking-wider text-slate-400 bg-white/5 px-2 py-0.5 rounded-md border border-white/10"
          >
            {spec.tag}
          </span>
        </div>

        {/* Center 3-Layer Clean Architecture Diagram (LTR Strict) */}
        <div
          dir="ltr"
          className="relative z-10 grid grid-cols-3 gap-2 sm:gap-3 items-stretch my-auto py-2"
        >
          {spec.layers.map((layer, idx) => (
            <div
              key={layer.name}
              className="relative flex flex-col justify-center rounded-lg border border-white/10 bg-navy-light/50 px-2 py-2 sm:px-2.5 sm:py-2.5 backdrop-blur-md text-center"
            >
              <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-gold/80">
                L{idx + 1}
              </span>
              <span className="mt-0.5 text-[11px] sm:text-xs font-bold text-white leading-tight truncate">
                {layer.name}
              </span>
              <span className="mt-0.5 text-[10px] text-slate-400 leading-tight truncate">
                {layer.detail}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Architectural Highlights */}
        <div
          dir="ltr"
          className="relative z-10 flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-white/10"
        >
          {spec.metrics.map((metric) => (
            <span
              key={metric}
              className="inline-flex items-center gap-1 rounded-md bg-navy/85 border border-gold/20 px-2 py-0.5 text-[10px] font-mono text-emerald-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>{metric}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
