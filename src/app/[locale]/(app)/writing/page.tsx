import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { WritingBox } from "@/components/lesson/writing-box";
import { A1_UNITS } from "@/data/a1";
import { A1_EXTRA } from "@/data/a1/extra";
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
  const t = await getTranslations("book");

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight">{t("writingTitle")}</h1>
        <p className="mt-2 text-muted-foreground">{t("writingIntro")}</p>
      </header>
      {A1_UNITS.map((unit) => (
        <section key={unit.slug} className="space-y-3">
          <h2 className="font-display text-xl font-semibold">{unit.title}</h2>
          {unit.lessons.map((lesson) => (
            <details key={lesson.slug} className="rounded-2xl border border-border bg-card p-4">
              <summary className="cursor-pointer font-medium">
                {A1_EXTRA[lesson.slug].task[language]}
                {saved[lesson.slug] ? (
                  <span className="ml-2 text-sm text-success">{t("written")}</span>
                ) : null}
              </summary>
              <div className="pt-4">
                <WritingBox
                  slug={lesson.slug}
                  model={A1_EXTRA[lesson.slug].model}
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
