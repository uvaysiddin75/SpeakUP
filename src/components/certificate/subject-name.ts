import { T } from "@/components/certificate/texts";
import { findCourse, say } from "@/data/study";

/** "html" is a course, "english-a1" is a level. */
export function subjectName(locale: string, subject: string) {
  const course = findCourse(subject);
  return course
    ? say(locale, course.title)
    : `${say(locale, T.englishLevel)} ${subject.replace("english-", "").toUpperCase()}`;
}
