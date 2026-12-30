import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Vazirmatn } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "@/app/globals.css";
import { getDictionary } from "@/lib/dictionary";
import { locales, isRtlLang, type Locale, defaultLocale } from "@/lib/i18n";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazirmatn",
});

export const viewport: Viewport = {
  themeColor: "#0B132B",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const SITE_URL = "https://mahdi-portfolio-cyan.vercel.app";

function buildStructuredData(validLang: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Mahdi Mohebi Nia",
        alternateName: "مهدی محبی نیا",
        jobTitle: "Principal Software Architect & Full-Stack Developer",
        description,
        url: `${SITE_URL}/${validLang}`,
        image: `${SITE_URL}/opengraph-image.png`,
        sameAs: ["https://github.com/mahdimohebiiizm-stack"],
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "NestJS",
          "Multi-Tenant Architecture",
          "Go",
          "Python",
          "FastAPI",
          "Flutter",
          "PostgreSQL",
          "Redis",
          "gRPC",
          "Docker",
          "Clean Architecture",
          "Edge Computing",
          "IoT Telemetry",
        ],
      },
      {
        "@type": "ScholarlyArticle",
        "@id": `${SITE_URL}/#dsea-2026-paper`,
        name: "Elevator Status Monitoring and Control via Arduino and Flutter",
        alternateName: "نظارت و کنترل وضعیت آسانسور از طریق آردوینو و فلاتر",
        author: [
          {
            "@type": "Person",
            "@id": `${SITE_URL}/#person`,
            name: "Mahdi Mohebi Nia",
          },
          {
            "@type": "Person",
            name: "Fahimeh Yazdanpanah",
          },
        ],
        datePublished: "2026-11",
        inLanguage: "fa",
        publisher: {
          "@type": "Organization",
          name: "DSEA 2026 Conference Proceedings",
        },
        isPartOf: {
          "@type": "PublicationEvent",
          name: "The 3rd National Conference and 1st International Conference on Data Science in Engineering Applications (DSEA 2026)",
        },
        identifier: [
          {
            "@type": "PropertyValue",
            propertyID: "ISC",
            value: "05260-86330",
          },
          {
            "@type": "PropertyValue",
            propertyID: "DOR",
            value: "20.1001.2.0526086330.1405.3.1.17.7",
          },
        ],
        url: "https://github.com/mahdimohebiiizm-stack/elevator-iot-telemetry",
      },
    ],
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) {
    notFound();
  }
  const validLang = lang as Locale;
  const dict = await getDictionary(validLang);

  const title = dict.seo.title;
  const description = dict.hero.description;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: "%s | Mahdi Mohebi Nia",
    },
    description,
    alternates: {
      canonical: `${SITE_URL}/${validLang}`,
      languages: {
        fa: `${SITE_URL}/fa`,
        en: `${SITE_URL}/en`,
        ar: `${SITE_URL}/ar`,
        zh: `${SITE_URL}/zh`,
        ru: `${SITE_URL}/ru`,
        "x-default": `${SITE_URL}/${defaultLocale}`,
      },
    },
    keywords: [
      "Mahdi Mohebi Nia",
      "Principal Software Architect",
      "Software Architect",
      "Full-Stack Developer",
      "Next.js",
      "React",
      "NestJS",
      "Multi-Tenant Architecture",
      "Go",
      "Flutter",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Redis",
      "Arduino",
      "IoT",
      "Edge Computing",
      "Clean Architecture",
      "Tailwind CSS",
      "TypeScript",
      "مهدی محبی نیا",
      "معمار ارشد نرم‌افزار",
      "توسعه‌دهنده فول‌استک",
    ],
    manifest: "/manifest.json",
    appleWebApp: {
      capable: true,
      statusBarStyle: "black-translucent",
      title: "M.M.NIA",
    },
    openGraph: {
      title,
      description,
      url: `https://mahdi-portfolio-cyan.vercel.app/${validLang}`,
      siteName: "Mahdi Mohebi Nia Portfolio",
      locale:
        validLang === "fa"
          ? "fa_IR"
          : validLang === "ar"
          ? "ar_SA"
          : validLang === "zh"
          ? "zh_CN"
          : validLang === "ru"
          ? "ru_RU"
          : "en_US",
      type: "website",
      images: [
        {
          url: "https://mahdi-portfolio-cyan.vercel.app/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "Mahdi Mohebi Nia - Principal Software Architect",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://mahdi-portfolio-cyan.vercel.app/opengraph-image.png"],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) {
    notFound();
  }
  const validLang = lang as Locale;
  const isRtl = isRtlLang(validLang);
  const dict = await getDictionary(validLang);
  const structuredDataJson = JSON.stringify(
    buildStructuredData(validLang, dict.hero.description)
  ).replace(/</g, "\\u003c");

  return (
    <html
      lang={validLang}
      dir={isRtl ? "rtl" : "ltr"}
      className={`${vazirmatn.variable} scroll-smooth overflow-x-hidden`}
    >
      <body
        className={`${vazirmatn.className} min-h-screen flex flex-col font-sans overflow-x-hidden max-w-full`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredDataJson }}
        />
        <Navbar
          dict={dict.navbar}
          currentLang={validLang}
          projects={dict.projects.items}
        />
        <main className="flex-1 overflow-x-hidden max-w-full">{children}</main>
        <Footer dict={dict.footer} />
      </body>
    </html>
  );
}
