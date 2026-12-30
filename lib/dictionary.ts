import type { Locale } from "@/lib/i18n";
import { defaultLocale, locales } from "@/lib/i18n";

const dictionaries: Record<
  Locale,
  () => Promise<typeof import("@/dictionaries/fa.json")>
> = {
  fa: () => import("@/dictionaries/fa.json").then((m) => m.default),
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
  ar: () => import("@/dictionaries/ar.json").then((m) => m.default),
  zh: () => import("@/dictionaries/zh.json").then((m) => m.default),
  ru: () => import("@/dictionaries/ru.json").then((m) => m.default),
};

export async function getDictionary(locale: string) {
  const targetLocale = (
    locales.includes(locale as Locale) ? locale : defaultLocale
  ) as Locale;
  return dictionaries[targetLocale]();
}

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;
export type SeoDict = Dictionary["seo"];
export type NavbarDict = Dictionary["navbar"];
export type HeroDict = Dictionary["hero"];
export type MindsetDict = Dictionary["mindset"];
export type SkillsDict = Dictionary["skills"];

export interface ProjectGallerySlide {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  orientation?: string;
  fit?: string;
}

export interface ProjectBlueprintLayer {
  name: string;
  detail: string;
}

export interface ProjectBlueprintSpec {
  heading: string;
  tag: string;
  layers: ProjectBlueprintLayer[];
  metrics: string[];
}

export interface ProjectKpi {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  featured: boolean;
  title: string;
  shortTitle: string;
  domainLabel: string;
  role: string;
  organization: string;
  githubUrl: string | null;
  liveUrl: string | null;
  releaseUrl: string | null;
  repoCtaType: string;
  secondaryActionType: string;
  secondarySlideIndex: number | null;
  statusBadge: string;
  statusTone: string;
  kpis: ProjectKpi[];
  gallery: ProjectGallerySlide[];
  blueprint: ProjectBlueprintSpec | null;
  description: string[];
  techStack: string[];
}

export type ProjectsDict = Omit<Dictionary["projects"], "items"> & {
  flagshipLabel: string;
  sourceCode: string;
  showcaseBtn: string;
  liveDemo: string;
  releaseBtn: string;
  inspectGalleryBtn: string;
  dseaCertBtn: string;
  walkthroughBtn: string;
  previewUi: string;
  closePreview: string;
  prevSlide: string;
  nextSlide: string;
  blueprintBadge: string;
  items: ProjectItem[];
};

export type ContactDict = Dictionary["contact"];
export type FooterDict = Dictionary["footer"];
