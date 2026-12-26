import type { Course, Lesson } from "@/data/study";
import { lessonsOf, movedLesson } from "@/data/study";
import { prisma } from "@/lib/prisma";
import { recordMeaningfulActivity } from "@/services/progress-service";

const TYPE = "study_completed";

/** Slugs of finished lessons as "course/lesson". */
export async function getStudyDone(userId: string): Promise<Set<string>> {
  const rows = await prisma.userActivity.findMany({
    where: { userId, type: TYPE },
    select: { meta: true },
  });
  return new Set(
    rows.flatMap(({ meta }) => {
      const key = meta && typeof meta === "object" && !Array.isArray(meta) ? meta.lesson : null;
      return typeof key === "string" ? [movedLesson(key) ?? key] : [];
    }),
  );
}

export async function completeStudyLesson(userId: string, course: Course, lesson: Lesson) {
  const key = `${course.slug}/${lesson.slug}`;
  if ((await getStudyDone(userId)).has(key)) return;
  await recordMeaningfulActivity(userId, {
    type: TYPE,
    title: `Completed lesson — ${lesson.title[0]}`,
    description: course.title[0],
    meta: { lesson: key },
  });
}

export function countDone(course: Course, done: ReadonlySet<string>) {
  return lessonsOf(course).filter((lesson) => done.has(`${course.slug}/${lesson.slug}`)).length;
}
