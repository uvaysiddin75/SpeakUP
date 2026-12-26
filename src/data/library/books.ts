import { GRAMMAR } from "@/data/grammar";
import type { FullLesson, GrammarUnit } from "@/data/grammar/types";
import type { VocabTopicSeed } from "@/data/skills/types";
import { VOCABULARY_CATALOG } from "@/data/skills/vocabulary-catalog";
import { COURSES } from "@/data/study";
import type { Course, Text } from "@/data/study/types";
import { A1_LISTENING, A1_READING } from "@/data/texts/a1";
import { A2_LISTENING, A2_READING } from "@/data/texts/a2";
import { B1_LISTENING, B1_READING } from "@/data/texts/b1";
import { B2_LISTENING, B2_READING } from "@/data/texts/b2";
import { C1_LISTENING, C1_READING } from "@/data/texts/c1";
import { C2_LISTENING, C2_READING } from "@/data/texts/c2";
import type { PracticeText } from "@/data/texts/types";
import { WRITING_TASKS, WRITING_TYPES, type WritingTaskItem } from "@/data/writing";

/** Our own textbooks. They are built from the lessons, so they grow together with them. */

const LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;
type Level = (typeof LEVELS)[number];

const TEXTS: Record<Level, PracticeText[]> = {
  a1: [...A1_READING, ...A1_LISTENING],
  a2: [...A2_READING, ...A2_LISTENING],
  b1: [...B1_READING, ...B1_LISTENING],
  b2: [...B2_READING, ...B2_LISTENING],
  c1: [...C1_READING, ...C1_LISTENING],
  c2: [...C2_READING, ...C2_LISTENING],
};

export type Chapter =
  | { kind: "grammar"; title: Text; unit: GrammarUnit<FullLesson>; level: Level }
  | { kind: "text"; title: Text; text: PracticeText }
  | { kind: "words"; title: Text; topic: VocabTopicSeed }
  | { kind: "writing"; title: Text; tasks: WritingTaskItem[] }
  | { kind: "study"; title: Text; course: Course; unit: Course["units"][number] };

export type OwnBook = {
  slug: string;
  topic: "english" | "code" | "math";
  /** Colour of the cover: a level or a subject */
  cover: { level: Level } | { subject: string };
  mark: string;
  title: Text;
  about: Text;
  chapters: Chapter[];
};

const same = (title: string): Text => [title, title, title];

const TYPE_TITLES: Record<string, Text> = {
  messages: ["Messages and emails", "Письма и сообщения", "Xat va xabarlar"],
  descriptions: ["Descriptions", "Описания", "Tasvirlar"],
  stories: ["Stories", "Рассказы", "Hikoyalar"],
  opinions: ["Opinions", "Мнение", "Fikr"],
};

function englishBooks(level: Level): OwnBook[] {
  const L = level.toUpperCase();
  const base = { topic: "english" as const, cover: { level }, mark: L };
  return [
    {
      ...base,
      slug: `grammar-${level}`,
      title: [`English grammar ${L}`, `Грамматика английского ${L}`, `Ingliz tili grammatikasi ${L}`],
      about: [
        "Rules, tables, examples, common mistakes and exercises with answers.",
        "Правила, таблицы, примеры, частые ошибки и упражнения с ответами.",
        "Qoidalar, jadvallar, misollar, ko‘p uchraydigan xatolar va javobli mashqlar.",
      ],
      chapters: GRAMMAR[level]!.map((unit) => ({
        kind: "grammar" as const,
        title: same(unit.title.replace(/^\d+\.\s*/, "")),
        unit,
        level,
      })),
    },
    {
      ...base,
      slug: `reader-${level}`,
      title: [`Reader ${L}`, `Книга для чтения ${L}`, `O‘qish kitobi ${L}`],
      about: [
        "Short stories, letters and dialogues with a dictionary and questions.",
        "Короткие рассказы, письма и диалоги со словарём и вопросами.",
        "Lug‘at va savollari bor qisqa hikoyalar, xatlar va suhbatlar.",
      ],
      chapters: TEXTS[level].map((text) => ({ kind: "text" as const, title: same(text.title), text })),
    },
    {
      ...base,
      slug: `words-${level}`,
      title: [`Dictionary by topic ${L}`, `Словарь по темам ${L}`, `Mavzuli lug‘at ${L}`],
      about: [
        "Words with pronunciation, translation and an example.",
        "Слова с произношением, переводом и примером.",
        "Talaffuzi, tarjimasi va misoli bilan so‘zlar.",
      ],
      chapters: VOCABULARY_CATALOG[L as Uppercase<Level>].map((topic) => ({
        kind: "words" as const,
        title: same(topic.title),
        topic,
      })),
    },
    {
      ...base,
      slug: `writing-${level}`,
      title: [`Writing workbook ${L}`, `Письмо: задания и образцы ${L}`, `Yozish: topshiriq va namunalar ${L}`],
      about: [
        "Tasks with a plan, useful phrases and a sample text.",
        "Задания с планом, полезными фразами и образцом текста.",
        "Reja, foydali iboralar va namunaviy matnli topshiriqlar.",
      ],
      chapters: WRITING_TYPES.flatMap((type) => {
        const tasks = WRITING_TASKS.filter((task) => task.level === level && task.type === type);
        return tasks.length ? [{ kind: "writing" as const, title: TYPE_TITLES[type]!, tasks }] : [];
      }),
    },
  ];
}

export const OWN_BOOKS: OwnBook[] = [
  ...LEVELS.flatMap(englishBooks),
  ...COURSES.map((course): OwnBook => ({
    slug: `book-${course.slug}`,
    topic: course.slug === "math" ? "math" : "code",
    cover: { subject: course.slug },
    mark: course.slug,
    title: course.title,
    about: course.description,
    chapters: course.units.map((unit) => ({ kind: "study" as const, title: unit.title, course, unit })),
  })),
];

export const findBook = (slug: string) => OWN_BOOKS.find((book) => book.slug === slug);
