/** [English, Russian, Uzbek] */
export type Text = readonly [en: string, ru: string, uz: string];

export type WidgetName = "line" | "parabola" | "circle" | "password" | "caesar";

export type Block =
  | { h: Text }
  | { p: Text }
  | { note: Text }
  /** An example. `out` is what it prints; a Python example can also be run. */
  | { code: string; out?: string }
  | { widget: WidgetName };

type Option = Text | string;

export type Check =
  /** The first option is the right one. They are shuffled on the page. */
  | { kind: "choice"; q: Text; options: readonly Option[]; why: Text }
  | { kind: "number"; q: Text; answer: number; why: Text }
  /** Python: each test is [input, expected output]. */
  | { kind: "python"; q: Text; start: string; tests: readonly (readonly [string, string])[]; hint: Text; solution: string }
  /** HTML page: each test is a JavaScript expression that must be true inside the page. */
  | { kind: "page"; q: Text; start: string; tests: readonly (readonly [test: string, says: Text])[]; hint: Text; solution: string };

export type Lesson = { slug: string; title: Text; goal: Text; blocks: readonly Block[]; checks: readonly Check[] };
export type Unit = { title: Text; lessons: readonly Lesson[] };
export type Course = { slug: string; title: Text; description: Text; units: readonly Unit[] };
