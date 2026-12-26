import { findLesson } from "@/data/grammar";
import { rulePages } from "@/data/grammar/book";
import type { VocabWordSeed } from "@/data/skills/types";
import { VOCABULARY_CATALOG } from "@/data/skills/vocabulary-catalog";
import { prisma } from "@/lib/prisma";

export type ExplainLanguage = "en" | "ru" | "uz";

/** What is known about a question: enough to explain any answer to it. */
export type QuestionFacts = {
  prompt: string;
  options: string[];
  right: string;
  /** The right sentence or a note stored with the question */
  note: string | null;
  lesson: string | null;
  text: string | null;
};

const asText = (value: unknown) => (typeof value === "string" ? value : value === null ? "" : JSON.stringify(value));
const asList = (value: unknown) => (Array.isArray(value) ? value.map(String) : []);

export async function getQuestionFacts(id: string): Promise<QuestionFacts | null> {
  const question = await prisma.question.findUnique({
    where: { id },
    include: {
      quizzes: {
        select: {
          quiz: {
            select: { readingText: { select: { text: true } }, listeningTask: { select: { transcript: true } } },
          },
        },
      },
    },
  });
  if (!question) return null;
  const texts = question.quizzes.map(({ quiz }) => quiz.readingText?.text ?? quiz.listeningTask?.transcript);
  return {
    prompt: question.prompt,
    options: asList(question.options),
    right: asText(question.correctAnswer),
    note: question.explanation,
    lesson: question.tags.find((tag) => findLesson(tag)) ?? null,
    text: texts.find(Boolean) ?? null,
  };
}

export async function getPracticeFacts(id: string): Promise<QuestionFacts | null> {
  const item = await prisma.practiceItem.findUnique({
    where: { id },
    include: { practice: { select: { subtopic: { select: { slug: true } } } } },
  });
  return item ? practiceFacts(item, item.practice.subtopic.slug) : null;
}

export function practiceFacts(
  item: { prompt: string; options: unknown; correctAnswer: unknown; explanation: string | null },
  lesson: string,
): QuestionFacts {
  return {
    prompt: item.prompt,
    options: asList(item.options),
    right: asText(item.correctAnswer),
    note: item.explanation,
    lesson: findLesson(lesson) ? lesson : null,
    text: null,
  };
}

/** A sentence already has its own full stop. */
const dot = (text: string) => (/[.!?]$/.test(text) ? "" : ".");

const T = {
  wrong: {
    en: (picked: string, right: string) => `“${picked}” does not fit here. Right: “${right}”${dot(right)}`,
    ru: (picked: string, right: string) => `«${picked}» здесь не подходит. Верно: «${right}»${dot(right)}`,
    uz: (picked: string, right: string) => `«${picked}» bu yerga to‘g‘ri kelmaydi. To‘g‘risi: «${right}»${dot(right)}`,
  },
  rule: { en: "The rule:", ru: "Правило:", uz: "Qoida:" },
  look: { en: "Look in the text:", ru: "Посмотрите в тексте:", uz: "Matnga qarang:" },
  means: {
    en: (word: string, meaning: string) => `“${word}” means “${meaning}”.`,
    ru: (word: string, meaning: string) => `«${word}» значит «${meaning}».`,
    uz: (word: string, meaning: string) => `«${word}» «${meaning}» degani.`,
  },
};

const key = (text: string) => text.trim().toLowerCase();
const WORDS = new Map<string, VocabWordSeed>();
for (const topics of Object.values(VOCABULARY_CATALOG)) {
  for (const word of topics.flatMap((topic) => topic.words)) {
    for (const name of [word.word, word.translationRu, word.translationUz]) {
      if (!WORDS.has(key(name))) WORDS.set(key(name), word);
    }
  }
}

function wordMeaning(word: VocabWordSeed, language: ExplainLanguage) {
  const meaning =
    language === "uz" ? word.translationUz : language === "ru" ? word.translationRu : `${word.translationRu}, ${word.translationUz}`;
  return T.means[language](word.word, meaning);
}

const COMMON = new Set("a an the is are was were do does did what who where when why how which to of in on at and or it he she they his her their for with that this".split(" "));
const tokens = (text: string) => text.toLowerCase().match(/[a-z0-9']+/g)?.filter((word) => !COMMON.has(word)) ?? [];

/** The sentence of a text that shares most words with the question and its answer. */
export function findSentence(text: string, prompt: string, right: string): string | null {
  const answer = new Set(tokens(right));
  const question = new Set(tokens(prompt));
  let best: { score: number; sentence: string } = { score: 0, sentence: "" };
  for (const sentence of text.split(/(?<=[.!?])\s+|\n/)) {
    const words = new Set(tokens(sentence));
    let score = 0;
    for (const word of words) score += (answer.has(word) ? 3 : 0) + (question.has(word) ? 1 : 0);
    if (score > best.score) best = { score, sentence: sentence.trim() };
  }
  return best.score >= 3 ? best.sentence : null;
}

/** The rule in the learner's language, not longer than a few lines. */
export function lessonRule(slug: string, language: ExplainLanguage) {
  const lesson = findLesson(slug)?.lesson;
  if (!lesson) return null;
  const pages = rulePages(lesson.rule[language]);
  let rule = pages[0] ?? "";
  for (const page of pages.slice(1)) {
    if (rule.length + page.length > 520) break;
    rule += `\n${page}`;
  }
  return rule;
}

/** Explains an answer without AI: from the lesson, the text or the dictionary. */
export function explainFromLesson(
  facts: QuestionFacts,
  picked: string,
  isRight: boolean,
  language: ExplainLanguage,
  withRule = true,
): string {
  const parts: string[] = [];
  if (!isRight && picked) parts.push(T.wrong[language](picked, facts.right));

  if (facts.lesson) {
    const lesson = findLesson(facts.lesson)!.lesson;
    if (facts.note && facts.note !== facts.right) parts.push(facts.note);
    const known = lesson.mistakes.find(([wrong, right]) => wrong === picked || right === facts.right);
    const why = known && (language === "ru" ? known[2] : language === "uz" ? known[3] : "");
    if (why) parts.push(why);
    if (withRule) parts.push(`${T.rule[language]} ${lessonRule(facts.lesson, language)}`);
    return parts.join("\n");
  }

  if (facts.text) {
    const sentence = findSentence(facts.text, facts.prompt, facts.right);
    if (sentence) parts.push(`${T.look[language]} ${sentence}`);
    return parts.join("\n");
  }

  const quoted = /"([^"]+)"/.exec(facts.prompt)?.[1] ?? "";
  const word = WORDS.get(key(facts.right)) ?? WORDS.get(key(quoted));
  if (word) {
    parts.push(wordMeaning(word, language), word.example);
    const other = isRight ? undefined : WORDS.get(key(picked));
    if (other && other !== word) parts.push(wordMeaning(other, language));
  } else if (facts.note) {
    parts.push(facts.note);
  }
  return parts.join("\n");
}
