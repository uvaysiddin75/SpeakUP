import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { LESSON_COUNT } from "@/data/grammar";
import { COURSES, lessonsOf, say } from "@/data/study";
import { SubjectMark } from "@/components/study/subject-mark";
import { Link } from "@/i18n/navigation";

/** All subjects, one line each. With `done`, finished lessons are counted. */
export function SubjectList({ done }: { done?: ReadonlySet<string> }) {
  const t = useTranslations("study");
  const locale = useLocale();
  const rows = [
    {
      slug: "english",
      href: "/courses",
      title: t("english"),
      description: t("englishText"),
      total: LESSON_COUNT,
      finished: 0,
    },
    ...COURSES.map((course) => {
      const lessons = lessonsOf(course);
      return {
        slug: course.slug,
        href: `/study/${course.slug}`,
        title: say(locale, course.title),
        description: say(locale, course.description),
        total: lessons.length,
        finished: done ? lessons.filter((lesson) => done.has(`${course.slug}/${lesson.slug}`)).length : 0,
      };
    }),
  ];

  return (
    <ul className="divide-y divide-border border-y border-border">
      {rows.map((row) => (
        <li key={row.slug} data-subject={row.slug}>
          <Link
            href={row.href}
            className="group grid grid-cols-[3rem_1fr_auto] items-center gap-x-4 gap-y-1 py-5 transition-colors hover:bg-primary/5 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.3fr)_auto] sm:gap-x-6 sm:px-3"
          >
            <SubjectMark subject={row.slug} className="col-start-1 row-start-1 h-12 w-12 sm:h-14 sm:w-14" />
            <span className="col-start-2 row-start-1 min-w-0">
              <span className="block font-display text-xl font-bold sm:text-2xl">{row.title}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                {row.finished ? t("doneOf", { done: row.finished, total: row.total }) : t("lessonCount", { count: row.total })}
              </span>
            </span>
            <span className="col-start-2 row-start-2 text-muted-foreground sm:col-start-3 sm:row-start-1">
              {row.description}
            </span>
            <span className="col-start-3 row-start-1 flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary sm:col-start-4 group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowRight className="h-5 w-5" aria-hidden />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
