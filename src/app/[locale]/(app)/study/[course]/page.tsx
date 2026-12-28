import { Award, Check } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { T } from "@/components/certificate/texts";
import { SubjectMark } from "@/components/study/subject-mark";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";
import { findCourse, lessonsOf, say } from "@/data/study";
import { Link, redirect } from "@/i18n/navigation";
import { countDone, getStudyDone } from "@/services/study-service";

type Props = { params: Promise<{ locale: string; course: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, course } = await params;
  const found = findCourse(course);
  return found ? { title: say(locale, found.title), description: say(locale, found.description) } : {};
}

export default async function CoursePage({ params }: Props) {
  const { locale, course: slug } = await params;
  setRequestLocale(locale);
  if (slug === "web") redirect({ href: "/study/html", locale });
  const course = findCourse(slug);
  if (!course) notFound();

  const t = await getTranslations("study");
  const session = await auth();
  const done = session?.user?.id ? await getStudyDone(session.user.id) : new Set<string>();
  const lessons = lessonsOf(course);
  const finished = countDone(course, done);
  const isDone = (lesson: string) => done.has(`${course.slug}/${lesson}`);
  const next = lessons.find((lesson) => !isDone(lesson.slug)) ?? lessons[0]!;

  return (
    <div data-subject={course.slug} className="space-y-10">
      <header className="grid gap-6 rounded-3xl bg-card p-6 ring-1 ring-border sm:p-8 lg:grid-cols-[1fr_18rem] lg:items-end">
        <div>
          <SubjectMark subject={course.slug} className="h-16 w-16" />
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight">{say(locale, course.title)}</h1>
          <p className="mt-2 max-w-2xl text-lg text-muted-foreground">{say(locale, course.description)}</p>
        </div>
        <div className="space-y-4">
          <ProgressBar value={(finished / lessons.length) * 100} label={t("doneOf", { done: finished, total: lessons.length })} />
          {finished === lessons.length ? (
            <Button asChild size="lg" variant="accent" className="w-full">
              <Link href="/certificates">
                <Award className="h-5 w-5" aria-hidden />
                {say(locale, T.get)}
              </Link>
            </Button>
          ) : null}
          <Button asChild size="lg" className="w-full">
            <Link href={`/study/${course.slug}/${next.slug}`}>{finished ? t("continue") : t("begin")}</Link>
          </Button>
        </div>
      </header>

      {course.units.map((unit) => (
        <section key={unit.title[0]}>
          <h2 className="font-display text-2xl font-bold">{say(locale, unit.title)}</h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {unit.lessons.map((lesson) => {
              return (
                <li key={lesson.slug}>
                  <Link
                    href={`/study/${course.slug}/${lesson.slug}`}
                    className="flex h-full gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary"
                  >
                    <span
                      className={
                        isDone(lesson.slug)
                          ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success text-white dark:text-[#06291a]"
                          : "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary"
                      }
                    >
                      {isDone(lesson.slug) ? <Check className="h-4 w-4" aria-label={t("done")} /> : lessons.indexOf(lesson) + 1}
                    </span>
                    <span>
                      <span className="block font-semibold">{say(locale, lesson.title)}</span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">{say(locale, lesson.goal)}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
