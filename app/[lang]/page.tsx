import { notFound } from "next/navigation";
import Hero from "@/components/sections/Hero";
import Mindset from "@/components/sections/Mindset";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import ResearchEducation from "@/components/sections/ResearchEducation";
import Contact from "@/components/sections/Contact";
import { getDictionary } from "@/lib/dictionary";
import { locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) {
    notFound();
  }
  const dict = await getDictionary(lang as Locale);

  return (
    <>
      <Hero dict={dict.hero} />
      <Mindset dict={dict.mindset} />
      <Skills dict={dict.skills} />
      <Projects dict={dict.projects} />
      <ResearchEducation dict={dict.researchEducation} />
      <Contact dict={dict.contact} />
    </>
  );
}
