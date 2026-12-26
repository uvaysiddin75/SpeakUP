import { useTranslations } from "next-intl";
import { HeroDemo } from "@/components/home/hero-demo";
import { Button } from "@/components/ui/button";
import { Suzani } from "@/components/ui/suzani";
import { Link } from "@/i18n/navigation";

export function HeroSection() {
  const t = useTranslations("home");
  return (
    <section className="speakup-hero-panel relative -mt-20 overflow-hidden pt-20 text-white">
      <Suzani className="absolute -bottom-40 -right-56 w-[44rem] text-[#c98bd0]/30 lg:-right-52 lg:bottom-auto lg:top-1/2 lg:w-[58rem] lg:-translate-y-1/2 lg:text-[#c98bd0]/45" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
        <div>
          <h1 className="font-loud text-[clamp(1.85rem,7.4vw,3.2rem)] font-bold leading-[1.08] tracking-tight text-balance">
            {t("heroTitle")}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">{t("heroSubtitle")}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="accent">
              <Link href="/placement">{t("findLevel")}</Link>
            </Button>
            <Button asChild size="lg" className="border border-white/40 bg-transparent text-white hover:bg-white/10">
              <Link href="/study">{t("seeSubjects")}</Link>
            </Button>
          </div>
        </div>
        <HeroDemo />
      </div>
    </section>
  );
}
