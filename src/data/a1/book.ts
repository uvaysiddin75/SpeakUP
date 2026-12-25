import type { BookQuestion, LessonBookProps } from "@/components/lesson/lesson-book";
import { A1_EXTRA } from "./extra";
import type { A1Lesson } from "./types";

/** Alphabetical, so the position of the right answer gives nothing away. */
function question(text: string, right: string, wrong: string[]): BookQuestion {
  return {
    question: text,
    options: [right, ...wrong].sort((a, b) => a.localeCompare(b)),
    answer: right,
  };
}

export function buildBook(
  lesson: A1Lesson,
  language: "en" | "ru" | "uz",
): Omit<LessonBookProps, "savedText"> {
  const extra = A1_EXTRA[lesson.slug];
  const sentences = lesson.examples.map(([en]) => en);
  return {
    slug: lesson.slug,
    title: lesson.title,
    goal: lesson.goal[language],
    rules: lesson.rule[language].split("\n\n"),
    examples: lesson.examples.map(([en, ru, uz]) => ({
      en,
      note: language === "ru" ? ru : language === "uz" ? uz : "",
    })),
    // The graded test uses all eight gaps; the book shows three as a warm-up.
    check: lesson.gaps.slice(0, 3).map(([sentence, right, ...wrong]) => question(sentence, right, wrong)),
    listening: sentences
      .slice(0, 3)
      .map((sentence, index) =>
        question(sentence, sentence, [sentences[(index + 1) % 5], sentences[(index + 3) % 5]]),
      ),
    text: extra.text,
    questions: extra.questions.map(([text, right, ...wrong]) => question(text, right, wrong)),
    task: extra.task[language],
    model: extra.model,
  };
}

/** Cover, rules, examples, check, listening, reading, questions, writing. */
export function pageCount(lesson: A1Lesson, language: "en" | "ru" | "uz") {
  return 7 + lesson.rule[language].split("\n\n").length;
}
