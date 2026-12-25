import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { WritingBox } from "@/components/lesson/writing-box";
import { GRAMMAR } from "@/data/grammar";
import { getLevelAccess } from "@/services/level-access";
import { getSavedWriting } from "@/services/writing-service";

export default async function WritingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const language = locale === "ru" || locale === "uz" ? locale : "en";
  const session = await auth();
  const saved = session?.user?.id ? await getSavedWriting(session.user.id) : {};
  const access = await getLevelAccess();
  const units = Object.entries(GRAMMAR).flatMap(([level, items]) =>
    access[level]?.open ? items.map((unit) => ({ ...unit, level: level.toUpperCase() })) : [],
  );
  const t = await getTranslations("book");

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight">{t("writingTitle")}</h1>
        <p className="mt-2 text-muted-foreground">{t("writingIntro")}</p>
      </header>
      {units.map((unit) => (
        <section key={`${unit.level}-${unit.slug}`} className="space-y-3">
          <h2 className="font-display text-xl font-semibold">{unit.level} · {unit.title}</h2>
          {unit.lessons.map((lesson) => (
            <details key={lesson.slug} className="rounded-2xl border border-border bg-card p-4">
              <summary className="cursor-pointer font-medium">
                {lesson.extra.task[language]}
                {saved[lesson.slug] ? (
                  <span className="ml-2 text-sm text-success">{t("written")}</span>
                ) : null}
              </summary>
              <div className="pt-4">
                <WritingBox
                  slug={lesson.slug}
                  model={lesson.extra.model}
                  initialText={saved[lesson.slug]}
                />
              </div>
            </details>
          ))}
        </section>
      ))}
    </div>
  );
}
