import { setRequestLocale } from "next-intl/server";
import { CtaSection } from "@/components/home/cta-section";
import { FeaturesSection } from "@/components/home/features-section";
import { HeroSection } from "@/components/home/hero-section";
import { LevelsSection } from "@/components/home/levels-section";
import { SiteSection } from "@/components/home/site-section";
import { SubjectsSection } from "@/components/home/subjects-section";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <SubjectsSection />
      <LevelsSection />
      <FeaturesSection />
      <SiteSection />
      <CtaSection />
    </>
  );
}
