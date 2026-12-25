/** [English, Russian, Uzbek] */
export type Example = [en: string, ru: string, uz: string];
/** Sentence with ___, the right word, then wrong words */
export type Gap = [sentence: string, right: string, ...wrong: string[]];
/** The right sentence, then wrong ones */
export type Pick = [right: string, ...wrong: string[]];
/** What learners say, what is right, and why (Russian, Uzbek) */
export type Mistake = [wrong: string, right: string, ru: string, uz: string];
export type Text = { en: string; ru: string; uz: string };
/** One string per page. In a plain string, an empty line starts a new page. */
export type Rule = string | string[];

export interface LessonExtra {
  text: string;
  questions: [question: string, right: string, ...wrong: string[]][];
  task: Text;
  model: string;
}

export interface GrammarLesson {
  slug: string;
  title: string;
  goal: Text;
  rule: { en: Rule; ru: Rule; uz: Rule };
  /** The first row is the heading */
  forms?: string[][];
  examples: Example[];
  mistakes?: Mistake[];
  gaps: Gap[];
  picks: Pick[];
  extra?: LessonExtra;
}

export type FullLesson = Required<GrammarLesson>;

export interface GrammarUnit<Lesson = GrammarLesson> {
  slug: string;
  title: string;
  description: string;
  lessons: Lesson[];
}
