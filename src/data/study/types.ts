/** [English, Russian, Uzbek] */
export type Text = readonly [en: string, ru: string, uz: string];

export type WidgetName = "line" | "parabola" | "circle" | "password" | "caesar";

export type Block =
  | { h: Text }
  | { p: Text }
  | { note: Text }
  /** An example. `out` is what it prints; a Python example can also be run. */
  | { code: string; out?: string }
  /** A terminal to play in. */
  | { terminal: readonly string[] }
  | { widget: WidgetName };

type Option = Text | string;

export type Check =
  /** The first option is the right one. They are shuffled on the page. */
  | { kind: "choice"; q: Text; options: readonly Option[]; why: Text }
  | { kind: "number"; q: Text; answer: number; why: Text }
  /** Python: each test is [input, expected output]. */
  | { kind: "python"; q: Text; start: string; tests: readonly (readonly [string, string])[]; hint: Text; solution: string }
  /** HTML page: each test is a JavaScript expression that must be true inside the page. */
  | { kind: "page"; q: Text; start: string; tests: readonly (readonly [test: string, says: Text])[]; hint: Text; solution: string }
  /** JavaScript: the tests are expressions that see the learner's names, `logs` (printed lines) and `source`. */
  | { kind: "js"; q: Text; start: string; tests: readonly (readonly [test: string, says: Text])[]; hint: Text; solution: string }
  /** SQL: the result is compared with the solution's. `after` looks at the tables after a change. */
  | { kind: "sql"; q: Text; start: string; solution: string; hint: Text; ordered?: boolean; after?: string }
  /** A terminal with git. `setup` has already been typed. */
  | { kind: "git"; q: Text; setup: readonly string[]; goals: readonly (readonly [GitGoal, Text])[]; hint: Text; solution: readonly string[] };

/** What must be true in the practice repository. */
export type GitGoal =
  | { repo: true }
  | { commits: number }
  /** A commit with exactly this message can be reached from the current branch. */
  | { message: string }
  | { branch: string }
  | { noBranch: string }
  | { on: string }
  /** The saved (committed) content of a file on the current branch; null: the file isn't there. */
  | { saved: readonly [file: string, text: string | null] }
  | { staged: string }
  | { notStaged: string }
  | { clean: true }
  /** The branch is a part of the current one. */
  | { merged: string }
  /** The branch on the server is the same as here. */
  | { pushed: string }
  /** The learner has used this command. */
  | { used: string };

export type Lesson = { slug: string; title: Text; goal: Text; blocks: readonly Block[]; checks: readonly Check[] };
export type Unit = { title: Text; lessons: readonly Lesson[] };
export type CourseLanguage = "python" | "page" | "js" | "sql" | "shell";
export type Course = { slug: string; language?: CourseLanguage; title: Text; description: Text; units: readonly Unit[] };
