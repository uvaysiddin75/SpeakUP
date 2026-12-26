import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { Blocks } from "@/components/study/blocks";
import { LearningSessionTracker } from "@/components/progress/learning-session-tracker";
import { StudyChecks, type PageCheck } from "@/components/study/study-checks";
import { findStudyLesson, movedLesson, say, type Check } from "@/data/study";
import { Link, redirect } from "@/i18n/navigation";
import { isAiConfigured } from "@/lib/ai";
import { shuffled } from "@/lib/shuffled";
import { getStudyDone } from "@/services/study-service";

type Props = { params: Promise<{ locale: string; course: string; lesson: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, course, lesson } = await params;
  const found = findStudyLesson(course, lesson);
  return found ? { title: say(locale, found.lesson.title), description: say(locale, found.lesson.goal) } : {};
}

function translate(check: Check, locale: string, seed: string): PageCheck {
  const q = say(locale, check.q);
  switch (check.kind) {
    case "choice":
      return {
        kind: "choice",
        q,
        why: say(locale, check.why),
        options: shuffled(check.options.map((option, i) => ({ text: say(locale, option), right: i === 0 })), seed),
      };
    case "number":
      return { kind: "number", q, answer: check.answer, why: say(locale, check.why) };
    case "python":
      return {
        kind: "python",
        q,
        start: check.start,
        tests: check.tests.map(([input, output]) => [input, output]),
        hint: say(locale, check.hint),
        solution: check.solution,
      };
    case "page":
    case "js":
      return {
        kind: check.kind,
        q,
        start: check.start,
        tests: check.tests.map(([test, says]) => ({ test, says: say(locale, says) })),
        hint: say(locale, check.hint),
        solution: check.solution,
      };
    case "sql":
      return { ...check, q, hint: say(locale, check.hint) };
    case "git":
      return {
        kind: "git",
        q,
        setup: check.setup,
        goals: check.goals.map(([goal, says]) => ({ goal, says: say(locale, says) })),
        hint: say(locale, check.hint),
        solution: check.solution,
      };
  }
}

export default async function StudyLessonPage({ params }: Props) {
  const { locale, course: courseSlug, lesson: lessonSlug } = await params;
  setRequestLocale(locale);
  const found = findStudyLesson(courseSlug, lessonSlug);
  if (!found) {
    const moved = movedLesson(`${courseSlug}/${lessonSlug}`);
    if (moved) redirect({ href: `/study/${moved}`, locale });
    notFound();
  }

  const { course, lesson, index, next, total } = found;
  const t = await getTranslations("study");
  const session = await auth();
  const done = session?.user?.id ? await getStudyDone(session.user.id) : new Set<string>();

  return (
    <article data-subject={course.slug} className="mx-auto max-w-3xl space-y-10">
      <LearningSessionTracker kind="study" entityId={`${course.slug}/${lesson.slug}`} />
      <header>
        <Link href={`/study/${course.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {say(locale, course.title)}
        </Link>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">{say(locale, lesson.title)}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{say(locale, lesson.goal)}</p>
        <p className="mt-2 text-sm text-muted-foreground">{t("lessonOf", { number: index + 1, total })}</p>
      </header>

      <Blocks
        blocks={lesson.blocks}
        locale={locale}
        language={course.language}
      />

      <StudyChecks
        key={lesson.slug}
        course={course.slug}
        lesson={lesson.slug}
        checks={lesson.checks.map((check, i) => translate(check, locale, `${lesson.slug}${i}`))}
        ai={isAiConfigured()}
        wasDone={done.has(`${course.slug}/${lesson.slug}`)}
        next={next ? { href: `/study/${course.slug}/${next.slug}`, title: say(locale, next.title) } : null}
      />
    </article>
  );
}
