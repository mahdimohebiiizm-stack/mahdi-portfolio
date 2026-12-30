import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "https://mahdi-portfolio-cyan.vercel.app";

  const languageAlternates = locales.reduce(
    (acc, locale) => {
      acc[locale] = `${baseUrl}/${locale}`;
      return acc;
    },
    {} as Record<Locale, string>
  );

  return locales.map((lang) => ({
    url: `${baseUrl}/${lang}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: lang === "fa" || lang === "en" ? 1.0 : 0.8,
    alternates: {
      languages: languageAlternates,
    },
  }));
}
