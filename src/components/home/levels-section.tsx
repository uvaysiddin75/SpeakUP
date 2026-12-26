import { useTranslations } from "next-intl";
import { countLessons } from "@/data/grammar";
import { CEFR_LEVELS } from "@/lib/constants";
import { READY_LEVELS } from "@/lib/curriculum";
import { Reveal, Stagger } from "@/components/motion/reveal";
import { LevelCard } from "@/components/ui/level-card";

export function LevelsSection() {
  const t = useTranslations("home");

  return (
    <section className="border-y border-border bg-card/50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {t("levelsTitle")}
          </h2>
          <p className="mt-3 text-muted-foreground">{t("levelsSubtitle")}</p>
        </Reveal>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" stepMs={80}>
          {CEFR_LEVELS.filter((level) => (READY_LEVELS as readonly string[]).includes(level.slug)).map((level) => (
            <LevelCard
              key={level.code}
              code={level.code}
              name={t(`levels.${level.code}.name`)}
              description={t(`levels.${level.code}.description`)}
              topicsLabel={t("lessons", { count: countLessons(level.slug) })}
              href={`/courses/${level.slug}`}
            />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
