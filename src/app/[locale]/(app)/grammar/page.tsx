import { BookOpen, CheckCircle2, Lock } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";
import { A1_UNITS } from "@/data/a1";
import { pageCount } from "@/data/a1/book";
import { Link } from "@/i18n/navigation";
import { getCategoryFromLevel } from "@/services/curriculum-service";

export default async function GrammarPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const language = locale === "ru" || locale === "uz" ? locale : "en";
  const session = await auth();
  const t = await getTranslations("book");
  const result = await getCategoryFromLevel("a1", "grammar", session?.user?.id);

  const topics = result?.category.topics ?? [];
  const all = topics.flatMap((topic) =>
    topic.subtopics.map((lesson) => ({ ...lesson, topic: topic.slug })),
  );
  const isDone = (status: string) => status === "COMPLETED" || status === "MASTERED";
  const done = all.filter((lesson) => isDone(lesson.status)).length;
  const next = all.find((lesson) => !isDone(lesson.status) && lesson.status !== "LOCKED");

  return (
    <div className="space-y-8">
      <header className="space-y-4 rounded-3xl bg-gradient-to-br from-[var(--hero-from)] to-[var(--hero-to)] p-6 text-white md:p-8">
        <h1 className="font-display text-3xl font-bold tracking-tight">{t("title")}</h1>
        <p className="max-w-2xl text-white/85">{t("intro")}</p>
        {next ? (
          <Button asChild variant="accent">
            <Link href={`/courses/a1/grammar/${next.topic}/${next.slug}`}>
              <BookOpen className="h-4 w-4" aria-hidden />
              {t("continue", { lesson: next.title })}
            </Link>
          </Button>
        ) : null}
      </header>
      <ProgressBar
        value={all.length ? Math.round((done / all.length) * 100) : 0}
        label={t("done", { done, total: all.length })}
      />
      {topics.length === 0 ? <p>{t("empty")}</p> : null}
      <ol className="grid gap-5 lg:grid-cols-2">
        {topics.map((topic) => {
          const unit = A1_UNITS.find((item) => item.slug === topic.slug);
          const pages = unit?.lessons.reduce((sum, item) => sum + pageCount(item, language), 0);
          return (
            <li key={topic.slug} className="space-y-3 rounded-3xl border border-border bg-card p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-xl font-semibold">{topic.title}</h2>
                {pages ? (
                  <span className="shrink-0 text-sm text-muted-foreground">
                    {t("pages", { count: pages })}
                  </span>
                ) : null}
              </div>
              <ul className="space-y-1">
                {topic.subtopics.map((lesson) =>
                  lesson.status === "LOCKED" ? (
                    <li
                      key={lesson.slug}
                      className="flex min-h-11 items-center gap-3 px-3 text-muted-foreground"
                    >
                      <Lock className="h-4 w-4 shrink-0" aria-label={t("locked")} />
                      {lesson.title}
                    </li>
                  ) : (
                    <li key={lesson.slug}>
                      <Link
                        href={`/courses/a1/grammar/${topic.slug}/${lesson.slug}`}
                        className="flex min-h-11 items-center gap-3 rounded-xl px-3 font-medium hover:bg-muted"
                      >
                        {isDone(lesson.status) ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden />
                        ) : (
                          <BookOpen className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                        )}
                        {lesson.title}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
              {topic.topicFinalQuizId ? (
                <Button asChild variant="outline" size="sm">
                  <Link href={`/quiz/${topic.topicFinalQuizId}`}>{t("unitTest")}</Link>
                </Button>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
