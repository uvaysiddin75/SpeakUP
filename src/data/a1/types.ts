/** [English, Russian, Uzbek] */
export type Example = [en: string, ru: string, uz: string];
/** Sentence with ___, the right word, then wrong words */
export type Gap = [sentence: string, right: string, ...wrong: string[]];
/** The right sentence, then wrong ones */
export type Pick = [right: string, ...wrong: string[]];

export interface A1Lesson {
  slug: string;
  title: string;
  goal: { en: string; ru: string; uz: string };
  rule: { en: string; ru: string; uz: string };
  examples: Example[];
  gaps: Gap[];
  picks: Pick[];
}

export interface A1Unit {
  slug: string;
  title: string;
  description: string;
  lessons: A1Lesson[];
}
