export interface PracticeText {
  slug: string;
  title: string;
  text: string;
  /** [word, Russian, Uzbek] */
  words: [string, string, string][];
  /** [question, right answer, wrong answers] */
  questions: [question: string, right: string, ...wrong: string[]][];
}
