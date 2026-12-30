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

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  domainLabel: string;
  role: string;
  organization: string;
  githubUrl?: string | null;
  link?: string | null;
  liveUrl?: string | null;
  demo?: string | null;
  releaseUrl?: string | null;
  repoLabelKey?: string;
  isPrivate?: boolean;
  statusBadge: string;
  statusTone: string;
  privateSourceLabel?: string | null;
  gallery: ProjectGallerySlide[];
  blueprint?: ProjectBlueprintSpec | null;
  description: string[];
  techStack: string[];
}

export type ProjectsDict = Omit<Dictionary["projects"], "items"> & {
  sourceCode: string;
  architectureBtn: string;
  liveDemo: string;
  downloadRelease: string;
  viewDetails: string;
  productionBadge: string;
  publicRepoBadge: string;
  privateSourceBadge: string;
  previewUi: string;
  closePreview: string;
  prevSlide: string;
  nextSlide: string;
  blueprintBadge: string;
  items: ProjectItem[];
};

export type ContactDict = Dictionary["contact"];
export type FooterDict = Dictionary["footer"];
