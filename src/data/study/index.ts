import { CSS } from "./css";
import { GIT } from "./git";
import { HTML } from "./html";
import { JS } from "./js";
import { MATH } from "./math";
import { PYTHON } from "./python";
import { SECURITY } from "./security";
import { SQL } from "./sql";
import type { Course, Text } from "./types";

export * from "./types";

/** Subjects besides English. Their lessons live in code, so nothing has to be published. */
export const COURSES: readonly Course[] = [HTML, CSS, JS, PYTHON, SQL, GIT, MATH, SECURITY];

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

/** The first small course "web" grew into three; its lessons kept their names. */
export function movedLesson(key: string) {
  if (!key.startsWith("web/")) return null;
  const slug = key.slice(4);
  const course = [HTML, CSS, JS].find((item) => lessonsOf(item).some((lesson) => lesson.slug === slug));
  return course ? `${course.slug}/${slug}` : null;
}
