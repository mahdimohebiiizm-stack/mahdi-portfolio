import React from "react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlassCard from "@/components/ui/GlassCard";
import HighlightedText from "@/components/ui/HighlightedText";
import FadeInUp from "@/components/ui/motion/FadeInUp";
import ProjectGalleryTrigger from "@/components/ui/ProjectGalleryTrigger";
import type { ResearchEducationDict } from "@/lib/dictionary";

interface ResearchEducationProps {
  dict: ResearchEducationDict;
}

export default function ResearchEducation({ dict }: ResearchEducationProps) {
  const { research, education } = dict;

  return (
    <section
      id="research"
      className="relative py-20 md:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 inset-x-0 mx-auto -translate-y-1/2 w-80 h-80 bg-gold/5 rounded-full blur-3xl -z-10"
      />

      <Container>
        <FadeInUp>
          <SectionHeader
            title={dict.header.title}
            accentWord={dict.header.accentWord}
            subtitle={dict.header.subtitle}
          />
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-14 min-w-0 max-w-full">
          {/* Peer-Reviewed Paper Card (8 cols) */}
          <FadeInUp
            delay={0.08}
            className="lg:col-span-8 h-full min-w-0 max-w-full"
          >
            <GlassCard className="flex flex-col justify-between h-full gap-5 p-6 sm:p-7 min-w-0 max-w-full border border-gold/25 bg-gradient-to-br from-navy-light/20 via-navy-dark/80 to-navy/70">
              <div className="flex flex-col gap-3 min-w-0">
                <p className="text-xs font-semibold tracking-wide text-gold/90">
                  {research.eyebrow}
                </p>

                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                  <HighlightedText text={research.title} />
                </h3>

                <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-mono text-slate-300">
                  <bdi
                    dir="ltr"
                    className="inline-flex items-center rounded-lg border border-gold/15 bg-navy/80 px-2.5 py-1"
                  >
                    {research.iscId}
                  </bdi>
                  <bdi
                    dir="ltr"
                    className="inline-flex items-center rounded-lg border border-gold/15 bg-navy/80 px-2.5 py-1 break-all"
                  >
                    {research.dorId}
                  </bdi>
                </div>
              </div>

              <div className="pt-4 border-t border-gold/10 mt-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <ProjectGalleryTrigger
                  galleryId="iot-telemetry"
                  slideIndex={5}
                  label={research.certBtn}
                  icon="certificate"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-gold/30 bg-cyan-950/40 hover:bg-cyan-900/60 hover:border-gold/60 px-4 py-2.5 text-xs sm:text-sm font-bold text-cyan-200 hover:text-white transition-all duration-200 group/demo min-w-0"
                />

                <a
                  href={research.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-gold/25 bg-navy-light/80 hover:bg-white/10 hover:border-gold/50 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-200 hover:text-white transition-all duration-200 group/repo min-w-0"
                >
                  <svg
                    className="w-4 h-4 text-gold shrink-0 group-hover/repo:scale-110 transition-transform duration-200"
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
                  <span className="truncate">{research.docsBtn}</span>
                </a>
              </div>
            </GlassCard>
          </FadeInUp>

          {/* Education Card (4 cols, ZERO city or university location) */}
          <FadeInUp
            delay={0.14}
            className="lg:col-span-4 h-full min-w-0 max-w-full"
          >
            <GlassCard className="flex flex-col justify-between h-full gap-4 p-6 sm:p-7 min-w-0 max-w-full border border-gold/15">
              <div className="flex flex-col gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shadow-sm shadow-gold/10">
                  <svg
                    className="w-5 h-5 text-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 14l9-5-9-5-9 5 9 5z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 14l6.16-3.422A12.083 12.083 0 0112 21.5a12.083 12.083 0 01-6.16-10.922L12 14z"
                    />
                  </svg>
                </div>

                <p className="text-xs font-semibold tracking-wide text-gold/90">
                  {education.eyebrow}
                </p>

                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                  {education.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {education.note}
                </p>
              </div>
            </GlassCard>
          </FadeInUp>
        </div>
      </Container>
    </section>
  );
}
