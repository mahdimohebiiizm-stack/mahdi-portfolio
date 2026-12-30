import React from "react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import GlassCard from "@/components/ui/GlassCard";
import HighlightedText from "@/components/ui/HighlightedText";
import FadeInUp from "@/components/ui/motion/FadeInUp";
import ProjectGalleryLightbox from "@/components/ui/ProjectGalleryLightbox";
import ProjectGalleryTrigger from "@/components/ui/ProjectGalleryTrigger";
import ProjectArchitectureBlueprint from "@/components/ui/ProjectArchitectureBlueprint";
import type { ProjectItem, ProjectsDict } from "@/lib/dictionary";

interface ProjectsProps {
  dict: ProjectsDict;
}

function getBadgeClasses(tone: string) {
  switch (tone) {
    case "emerald":
      return {
        pill: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30 shadow-emerald-500/10",
        dot: "bg-emerald-500",
        ping: "bg-emerald-400",
        pulse: true,
      };
    case "cyan":
      return {
        pill: "text-cyan-300 bg-cyan-500/10 border-cyan-500/30 shadow-cyan-500/10",
        dot: "bg-cyan-400",
        ping: "bg-cyan-300",
        pulse: true,
      };
    default:
      return {
        pill: "text-gold-light bg-gold/10 border-gold/30 shadow-gold/10",
        dot: "bg-gold",
        ping: "bg-gold",
        pulse: false,
      };
  }
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LayersIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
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
  );
}

function renderProjectActions(project: ProjectItem, dict: ProjectsDict) {
  const repoUrl = project.githubUrl || undefined;
  const liveUrl = project.liveUrl || undefined;
  const releaseUrl = project.releaseUrl || undefined;
  const isShowcase = project.repoCtaType === "showcase";
  const isSource = project.repoCtaType === "source";
  const repoLabel = isShowcase ? dict.showcaseBtn : dict.sourceCode;

  // Case 1: Walkthrough CTA only (e.g., EdgeNet — active link to #contact)
  if (project.secondaryActionType === "walkthrough" && !repoUrl) {
    return (
      <div className="pt-2 relative group/split">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.5 rounded-full bg-gradient-to-r from-gold/25 via-emerald-500/20 to-gold/25 opacity-50 blur-sm group-hover/split:opacity-95 transition-opacity duration-300 -z-10"
        />
        <a
          href="#contact"
          className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full border border-gold/35 bg-navy-light/90 hover:bg-emerald-950/60 hover:border-emerald-400/60 px-5 py-3 text-xs sm:text-sm font-bold text-gold-light hover:text-white shadow-[0_0_15px_rgba(212,175,55,0.12)] transition-all duration-300 min-w-0"
        >
          <svg
            className="w-4 h-4 text-emerald-400 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          </svg>
          <span className="truncate">{dict.walkthroughBtn}</span>
          <svg
            className="w-3.5 h-3.5 text-gold shrink-0 rtl:rotate-180 group-hover/split:translate-x-0.5 rtl:group-hover/split:-translate-x-0.5 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </a>
      </div>
    );
  }

  // Case 2: Open Source Full-Width Single GitHub CTA (e.g., TaskFlow — zero redundant live button)
  if (project.secondaryActionType === "none" && repoUrl && isSource) {
    return (
      <div className="pt-2 relative group/split">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.5 rounded-full bg-gradient-to-r from-gold/25 via-amber-400/20 to-gold/25 opacity-50 blur-sm group-hover/split:opacity-95 transition-opacity duration-300 -z-10"
        />
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-navy-light/90 hover:bg-white/10 hover:border-gold/60 px-5 py-3 text-xs sm:text-sm font-bold text-slate-200 hover:text-white shadow-[0_0_15px_rgba(212,175,55,0.12)] transition-all duration-300 group/repo min-w-0"
        >
          <GitHubIcon className="w-4 h-4 text-gold group-hover/repo:scale-110 group-hover/repo:text-gold-light transition-all duration-300 shrink-0" />
          <span className="truncate">{repoLabel}</span>
        </a>
      </div>
    );
  }

  // Case 3: Dual Split Action Bar (Live Demo / Interactive Gallery / DSEA Certificate + Architecture Showcase)
  if (!repoUrl) {
    return null;
  }

  return (
    <div className="pt-2 relative group/split">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-0.5 rounded-full bg-gradient-to-r from-gold/30 via-emerald-500/20 to-gold/30 opacity-60 blur-sm group-hover/split:opacity-100 transition-opacity duration-300 animate-pulse -z-10"
      />

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center rounded-2xl sm:rounded-full overflow-hidden border border-gold/30 bg-navy-light/90 shadow-[0_0_15px_rgba(212,175,55,0.15)] ring-1 ring-gold/20 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-white/10">
        {/* Primary Interactive / Live CTA */}
        {project.secondaryActionType === "live" && liveUrl ? (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-3 text-xs sm:text-sm font-bold text-emerald-300 hover:text-white bg-emerald-950/40 hover:bg-emerald-900/60 transition-colors group/demo min-w-0"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="truncate">{dict.liveDemo}</span>
            <svg
              className="w-3.5 h-3.5 text-emerald-400 group-hover/demo:rotate-12 transition-transform duration-300 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 2a14.5 14.5 0 0 0 0 20M12 2a14.5 14.5 0 0 1 0 20M2 12h20"
              />
            </svg>
          </a>
        ) : project.secondaryActionType === "release" && releaseUrl ? (
          <a
            href={releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-3 text-xs sm:text-sm font-bold text-emerald-300 hover:text-white bg-emerald-950/40 hover:bg-emerald-900/60 transition-colors group/demo min-w-0"
          >
            <svg
              className="w-4 h-4 text-emerald-400 group-hover/demo:translate-y-0.5 transition-transform duration-300 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            <span className="truncate">{dict.releaseBtn}</span>
          </a>
        ) : project.secondaryActionType === "certificate" ? (
          <ProjectGalleryTrigger
            galleryId={project.id}
            slideIndex={project.secondarySlideIndex ?? 0}
            label={dict.dseaCertBtn}
            icon="certificate"
            className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-3 text-xs sm:text-sm font-bold text-cyan-200 hover:text-white bg-cyan-950/40 hover:bg-cyan-900/60 transition-colors group/demo min-w-0"
          />
        ) : project.secondaryActionType === "gallery" ? (
          <ProjectGalleryTrigger
            galleryId={project.id}
            slideIndex={project.secondarySlideIndex ?? 0}
            label={dict.inspectGalleryBtn}
            icon="gallery"
            className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-3 text-xs sm:text-sm font-bold text-emerald-300 hover:text-white bg-emerald-950/40 hover:bg-emerald-900/60 transition-colors group/demo min-w-0"
          />
        ) : null}

        {/* GitHub CTA (Architecture Showcase vs Open Source Code) */}
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-3 text-xs sm:text-sm font-bold text-slate-200 hover:text-white bg-navy-light/80 hover:bg-white/10 transition-colors group/repo min-w-0"
        >
          {isShowcase ? (
            <LayersIcon className="w-4 h-4 text-gold group-hover/repo:scale-110 group-hover/repo:text-gold-light transition-all duration-300 shrink-0" />
          ) : (
            <GitHubIcon className="w-4 h-4 text-gold group-hover/repo:scale-110 group-hover/repo:text-gold-light transition-all duration-300 shrink-0" />
          )}
          <span className="truncate">{repoLabel}</span>
        </a>
      </div>
    </div>
  );
}

export default function Projects({ dict }: ProjectsProps) {
  const featuredProjects = dict.items.filter((project) => project.featured);
  const gridProjects = dict.items.filter((project) => !project.featured);

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <Container>
        <FadeInUp>
          <SectionHeader
            title={dict.header.title}
            accentWord={dict.header.accentWord}
            subtitle={dict.header.subtitle}
          />
        </FadeInUp>

        {/* Full-Width Featured Flagship Project Card(s) (Meridian v3.0.0) */}
        {featuredProjects.length > 0 && (
          <div className="mt-16 flex flex-col gap-8 min-w-0 max-w-full">
            {featuredProjects.map((project) => {
              const repoUrl = project.githubUrl || undefined;
              const badgeStyle = getBadgeClasses(project.statusTone);

              return (
                <div
                  key={project.id}
                  id={project.id}
                  className="min-w-0 max-w-full scroll-mt-24"
                >
                  <FadeInUp delay={0.08} className="min-w-0 max-w-full">
                    <GlassCard className="relative overflow-hidden p-5 sm:p-7 lg:p-8 min-w-0 max-w-full border border-gold/35 bg-gradient-to-br from-navy-light/25 via-navy-dark/85 to-navy/80 shadow-2xl shadow-gold/10 transition-all duration-300 hover:border-gold/60">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 -end-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
                      />

                      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start min-w-0">
                        {/* Flagship Visual Gallery + Verified KPI Scorecard */}
                        <div className="lg:col-span-6 flex flex-col gap-4 min-w-0">
                          {project.gallery.length > 0 && (
                            <ProjectGalleryLightbox
                              galleryId={project.id}
                              slides={project.gallery}
                              title={project.title}
                              previewLabel={dict.previewUi}
                              closeLabel={dict.closePreview}
                              prevLabel={dict.prevSlide}
                              nextLabel={dict.nextSlide}
                              isFlagship
                            />
                          )}

                          {project.kpis.length > 0 && (
                            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                              {project.kpis.map((kpi) => (
                                <div
                                  key={kpi.value}
                                  className="rounded-xl border border-gold/20 bg-navy/75 px-3.5 py-2.5 backdrop-blur-md"
                                >
                                  <div
                                    dir="ltr"
                                    className="text-sm sm:text-base font-extrabold font-mono text-gold-light tracking-tight"
                                  >
                                    {kpi.value}
                                  </div>
                                  <div className="mt-0.5 text-[11px] sm:text-xs text-slate-300 leading-snug">
                                    {kpi.label}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Flagship Narrative, Tech Stack & CTAs */}
                        <div className="lg:col-span-6 flex flex-col justify-between h-full min-w-0">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-navy-dark bg-gradient-to-r from-amber-400 to-yellow-300 shadow-sm shadow-gold/30">
                                <svg
                                  className="w-3.5 h-3.5 shrink-0"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                  aria-hidden="true"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span>{dict.flagshipLabel}</span>
                              </span>

                              <span
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border shadow-sm ${badgeStyle.pill}`}
                              >
                                <span className="relative flex h-2 w-2 shrink-0">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                                </span>
                                <span>{project.statusBadge}</span>
                              </span>
                            </div>

                            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                              {repoUrl ? (
                                <a
                                  href={repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="hover:text-gold transition-colors inline-flex items-center gap-2 group/title"
                                >
                                  <span>{project.title}</span>
                                  <svg
                                    className="w-5 h-5 text-slate-400 group-hover/title:text-gold transition-transform group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 rtl:group-hover/title:-translate-x-0.5 shrink-0"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    aria-hidden="true"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                    />
                                  </svg>
                                </a>
                              ) : (
                                project.title
                              )}
                            </h3>

                            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                              <span className="font-semibold text-gold">
                                {project.role}
                              </span>
                              <span className="text-gold/40">•</span>
                              <span className="text-slate-400">
                                {project.organization}
                              </span>
                            </div>

                            <div className="my-5">
                              <ul className="space-y-2.5 list-disc ps-5 marker:text-gold text-slate-300 text-sm leading-relaxed">
                                {project.description.map((item, idx) => (
                                  <li key={idx}>
                                    <HighlightedText text={item} />
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="pt-5 border-t border-gold/15 mt-auto flex flex-col gap-4">
                            <div className="flex flex-wrap gap-2">
                              {project.techStack.map((tech) => (
                                <span
                                  key={tech}
                                  dir="ltr"
                                  className="inline-flex items-center px-3 py-1 rounded-full bg-navy border border-gold/25 text-xs text-slate-200 font-medium transition-colors hover:border-gold/50 hover:text-white"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            {renderProjectActions(project, dict)}
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  </FadeInUp>
                </div>
              );
            })}
          </div>
        )}

        {/* Symmetric 2x2 Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-8 sm:mt-10 min-w-0 max-w-full">
          {gridProjects.map((project, index) => {
            const repoUrl = project.githubUrl || undefined;
            const badgeStyle = getBadgeClasses(project.statusTone);
            const descriptions = Array.isArray(project.description)
              ? project.description
              : [];

            return (
              <div
                key={project.id}
                id={project.id}
                className="h-full min-w-0 max-w-full scroll-mt-24"
              >
                <FadeInUp
                  delay={index * 0.1}
                  className="h-full min-w-0 max-w-full"
                >
                  <GlassCard className="flex flex-col h-full justify-between p-5 sm:p-7 min-w-0 max-w-full border border-gold/15 transition-all duration-300 hover:border-gold/40">
                    <div className="flex flex-col min-w-0">
                      {/* Unified 16:10 Visual Preview / Interactive Gallery OR Architecture Blueprint */}
                      <div className="mb-5">
                        {project.gallery.length > 0 ? (
                          <ProjectGalleryLightbox
                            galleryId={project.id}
                            slides={project.gallery}
                            title={project.title}
                            previewLabel={dict.previewUi}
                            closeLabel={dict.closePreview}
                            prevLabel={dict.prevSlide}
                            nextLabel={dict.nextSlide}
                          />
                        ) : project.blueprint ? (
                          <ProjectArchitectureBlueprint
                            spec={project.blueprint}
                            badgeLabel={dict.blueprintBadge}
                          />
                        ) : null}
                      </div>

                      {/* Card Header */}
                      <div className="flex flex-col gap-2.5">
                        <span
                          className={`self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border shadow-sm ${badgeStyle.pill}`}
                        >
                          <span className="relative flex h-2 w-2 shrink-0">
                            {badgeStyle.pulse && (
                              <span
                                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${badgeStyle.ping}`}
                              />
                            )}
                            <span
                              className={`relative inline-flex rounded-full h-2 w-2 ${badgeStyle.dot}`}
                            />
                          </span>
                          <span>{project.statusBadge}</span>
                        </span>

                        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                          {repoUrl ? (
                            <a
                              href={repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-gold transition-colors inline-flex items-center gap-2 group/title"
                            >
                              <span>{project.title}</span>
                              <svg
                                className="w-4 h-4 text-slate-400 group-hover/title:text-gold transition-transform group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 rtl:group-hover/title:-translate-x-0.5 shrink-0"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                                aria-hidden="true"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                />
                              </svg>
                            </a>
                          ) : (
                            project.title
                          )}
                        </h3>

                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-semibold text-gold">
                            {project.role}
                          </span>
                          <span className="text-gold/40">•</span>
                          <span className="text-slate-400">
                            {project.organization}
                          </span>
                        </div>
                      </div>

                      {/* Card Body - Descriptions */}
                      <div className="my-5">
                        {descriptions.length === 1 ? (
                          <p className="text-slate-300 text-sm leading-relaxed">
                            <HighlightedText text={descriptions[0]} />
                          </p>
                        ) : (
                          <ul className="space-y-2.5 list-disc ps-5 marker:text-gold text-slate-300 text-sm leading-relaxed">
                            {descriptions.map((item, idx) => (
                              <li key={idx}>
                                <HighlightedText text={item} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    {/* Card Footer - Tech Stack & Honest CTA */}
                    <div className="pt-5 border-t border-gold/10 mt-auto flex flex-col gap-4">
                      {/* Tech Stack Badges (Strict LTR) */}
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            dir="ltr"
                            className="inline-flex items-center px-3 py-1 rounded-full bg-navy border border-navy-light text-xs text-slate-300 font-medium transition-colors hover:border-gold/30 hover:text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {renderProjectActions(project, dict)}
                    </div>
                  </GlassCard>
                </FadeInUp>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
