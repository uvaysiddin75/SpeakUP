import { useTranslations } from "next-intl";
import { PenDemo } from "@/components/home/pen-demo";
import { Button } from "@/components/ui/button";
import { GRAMMAR } from "@/data/grammar";
import { Link } from "@/i18n/navigation";

const LESSON_COUNT = Object.values(GRAMMAR)
  .flat()
  .reduce((sum, unit) => sum + unit.lessons.length, 0);

export function HeroSection() {
  const t = useTranslations("home");
  return (
    <section className="speakup-hero-panel text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16 lg:px-8 lg:py-20">
        <div>
          <h1 className="font-loud text-[clamp(1.75rem,7.2vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-balance">
            {t("heroTitle")}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{t("heroSubtitle", { count: LESSON_COUNT })}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="accent">
              <Link href="/dashboard">{t("startLearning")}</Link>
            </Button>
            <Button asChild size="lg" className="border-2 !border-white/60 bg-transparent text-white shadow-none hover:bg-white/10">
              <Link href="/courses">{t("exploreCourses")}</Link>
            </Button>
          </div>
        </div>
        <PenDemo />
      </div>
    </section>
  );
}
