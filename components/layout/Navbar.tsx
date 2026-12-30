"use client";

import React from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import type { NavbarDict, ProjectsDict } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

interface NavbarProps {
  dict: NavbarDict;
  currentLang: Locale;
  projects?: ProjectsDict["items"];
}

function getToneDot(tone: string) {
  switch (tone) {
    case "emerald":
      return "bg-emerald-400";
    case "cyan":
      return "bg-cyan-400";
    default:
      return "bg-gold";
  }
}

export default function Navbar({
  dict,
  currentLang,
  projects = [],
}: NavbarProps) {
  return (
    <header className="fixed top-0 start-0 w-full z-50 bg-navy-dark/70 backdrop-blur-xl border-b border-gold/10 transition-colors">
      <Container>
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center gap-1.5 sm:gap-2 group transition-transform hover:scale-105 shrink-0"
          >
            <span className="font-extrabold text-base sm:text-xl tracking-wider bg-gradient-to-r from-amber-500 to-yellow-300 bg-clip-text text-transparent">
              {dict.brand}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          </a>

          {/* Navigation Links, Language Switcher & Action */}
          <nav className="flex items-center gap-1.5 sm:gap-3 md:gap-6 overflow-x-auto sm:overflow-visible max-w-full [&::-webkit-scrollbar]:hidden py-1">
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <a
                href="#skills"
                className="px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-[15px] font-medium text-slate-200 hover:text-gold hover:bg-white/5 active:bg-white/10 transition-all duration-300 tracking-wide whitespace-nowrap"
              >
                {dict.skills}
              </a>

              {/* Projects Dropdown */}
              <div className="relative group">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-[15px] font-medium text-slate-200 hover:text-gold hover:bg-white/5 group-hover:text-gold group-hover:bg-white/5 active:bg-white/10 transition-all duration-300 tracking-wide whitespace-nowrap"
                >
                  <span>{dict.projects}</span>
                  <svg
                    className="w-3.5 h-3.5 text-slate-400 group-hover:text-gold transition-transform duration-300 group-hover:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </a>

                {/* Clean, High-Opacity Scannable Projects Dropdown (Concise Name + Short Domain Label) */}
                <div className="absolute top-full end-0 sm:end-auto sm:start-0 pt-3 hidden group-hover:block group-focus-within:block z-50">
                  <div className="flex flex-col w-[calc(100vw-2rem)] max-w-[340px] sm:w-[340px] max-h-[75dvh] overflow-y-auto bg-slate-950/95 backdrop-blur-xl border border-gold/25 rounded-2xl shadow-2xl shadow-black/80 p-2 gap-1.5">
                    {/* All Projects Header Link */}
                    <a
                      href="#projects"
                      className="hover:bg-white/5 px-3 py-2 rounded-xl transition-colors text-xs sm:text-sm font-semibold text-slate-200 hover:text-gold flex items-center justify-between group/all"
                    >
                      <span className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                        <span>{dict.allProjects}</span>
                      </span>
                      <svg
                        className="w-4 h-4 text-slate-400 group-hover/all:text-gold rtl:rotate-180 group-hover/all:translate-x-0.5 rtl:group-hover/all:-translate-x-0.5 transition-all"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </a>

                    {projects.length > 0 && (
                      <hr className="border-white/10 mx-1" />
                    )}

                    {/* Concise Project Rows */}
                    <div className="flex flex-col gap-1">
                      {projects.map((project) => (
                        <a
                          key={project.id}
                          href={`#${project.id}`}
                          className="group/row flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-transparent hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-200 min-w-0"
                        >
                          <div className="flex flex-col gap-0.5 min-w-0">
                            <span className="inline-flex items-center gap-2 font-bold text-xs sm:text-sm text-white group-hover/row:text-gold transition-colors truncate">
                              <span
                                className={`h-1.5 w-1.5 rounded-full shrink-0 ${getToneDot(
                                  project.statusTone
                                )}`}
                              />
                              <span className="truncate">
                                {project.shortTitle || project.title}
                              </span>
                            </span>
                            <span className="text-[11px] text-slate-400 ps-3.5 truncate">
                              {project.domainLabel}
                            </span>
                          </div>

                          <svg
                            className="w-3.5 h-3.5 text-slate-500 group-hover/row:text-gold rtl:rotate-180 group-hover/row:translate-x-0.5 rtl:group-hover/row:-translate-x-0.5 transition-all shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sleek Glassmorphic Language Switcher */}
            <div className="shrink-0">
              <LanguageSwitcher currentLang={currentLang} />
            </div>

            {/* CTA Action Button (Accessible & Visible on all screens) */}
            <a href="#contact" className="shrink-0">
              <Button
                variant="outline"
                className="inline-flex py-1.5 sm:py-2 px-2.5 sm:px-5 text-xs sm:text-sm font-medium whitespace-nowrap"
              >
                {dict.contact}
              </Button>
            </a>
          </nav>
        </div>
      </Container>
    </header>
  );
}
