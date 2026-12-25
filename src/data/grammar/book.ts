import type { BookQuestion, LessonBookProps } from "@/components/lesson/lesson-book";
import type { FullLesson, Rule } from "./types";

/** Alphabetical, so the position of the right answer gives nothing away. */
function question(text: string, right: string, wrong: string[]): BookQuestion {
  return {
    question: text,
    options: [right, ...wrong].sort((a, b) => a.localeCompare(b)),
    answer: right,
  };
}

export function rulePages(rule: Rule) {
  return typeof rule === "string" ? rule.split("\n\n") : rule;
}

/** Alphabetical order hides the right one and is the same on every visit. */
function shuffled(sentence: string) {
  const words = sentence.split(" ").sort((a, b) => a.localeCompare(b));
  return words.join(" ") === sentence ? words.reverse() : words;
}

export function buildBook(
  lesson: FullLesson,
  language: "en" | "ru" | "uz",
): Omit<LessonBookProps, "savedText" | "words"> {
  const { extra } = lesson;
  const sentences = lesson.examples.map(([en]) => en);
  return {
    slug: lesson.slug,
    title: lesson.title,
    goal: lesson.goal[language],
    rules: rulePages(lesson.rule[language]),
    forms: lesson.forms,
    examples: lesson.examples.map(([en, ru, uz]) => ({
      en,
      note: language === "ru" ? ru : language === "uz" ? uz : "",
    })),
    mistakes: lesson.mistakes.map(([wrong, right, ru, uz]) => ({
      wrong,
      right,
      why: language === "ru" ? ru : language === "uz" ? uz : "",
    })),
    // The graded test uses all eight gaps; the book shows three as a warm-up.
    check: lesson.gaps.slice(0, 3).map(([sentence, right, ...wrong]) => question(sentence, right, wrong)),
    build: lesson.examples
      .filter(([en]) => en.split(" ").length >= 3)
      .slice(0, 3)
      .map(([en, ru, uz]) => ({
        answer: en,
        words: shuffled(en),
        hint: language === "ru" ? ru : language === "uz" ? uz : "",
      })),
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

/** Everything except the word list, which depends on the dictionary. */
export function pageCount(lesson: FullLesson, language: "en" | "ru" | "uz") {
  return 10 + rulePages(lesson.rule[language]).length;
}
