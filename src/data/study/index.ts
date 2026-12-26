import { GIT } from "./git";
import { MATH } from "./math";
import { PYTHON } from "./python";
import { SECURITY } from "./security";
import { SQL } from "./sql";
import type { Course, Text } from "./types";
import { WEB } from "./web";

export * from "./types";

/** Subjects besides English. Their lessons live in code, so nothing has to be published. */
export const COURSES: readonly Course[] = [PYTHON, WEB, SQL, GIT, MATH, SECURITY];

export const say = (locale: string, text: Text | string) =>
  typeof text === "string" ? text : text[locale === "ru" ? 1 : locale === "uz" ? 2 : 0];

export const lessonsOf = (course: Course) => course.units.flatMap((unit) => unit.lessons);

export function findCourse(slug: string) {
  return COURSES.find((course) => course.slug === slug);
}

export function findStudyLesson(courseSlug: string, lessonSlug: string) {
  const course = findCourse(courseSlug);
  if (!course) return null;
  const lessons = lessonsOf(course);
  const index = lessons.findIndex((lesson) => lesson.slug === lessonSlug);
  if (index < 0) return null;
  return { course, lesson: lessons[index]!, index, next: lessons[index + 1], total: lessons.length };
}
