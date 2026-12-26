import { useTranslations } from "next-intl";
import { LevelLadder } from "@/components/placement/level-ladder";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export function LevelsSection() {
  const t = useTranslations("home");
  return (
    <section className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-16 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:items-end lg:px-8 lg:pt-24">
        <div className="lg:pb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{t("levelsTitle")}</h2>
          <p className="mt-3 text-lg text-muted-foreground">{t("levelsSubtitle")}</p>
          <Button asChild size="lg" className="mt-7">
            <Link href="/placement">{t("findLevel")}</Link>
          </Button>
        </div>
        <LevelLadder />
      </div>
    </section>
  );
}
