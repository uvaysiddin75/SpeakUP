import { A1 } from "./a1";
import { A2 } from "./a2";
import { B1 } from "./b1";
import { B2 } from "./b2";
import { C1 } from "./c1";
import { C2 } from "./c2";
import { FIRST_TASKS } from "./first";
import { parsePack } from "./parse";
import type { WritingTaskItem } from "./types";

export * from "./types";

export const WRITING_TASKS: WritingTaskItem[] = [
  ...FIRST_TASKS,
  ...parsePack("a1", A1),
  ...parsePack("a2", A2),
  ...parsePack("b1", B1),
  ...parsePack("b2", B2),
  ...parsePack("c1", C1),
  ...parsePack("c2", C2),
];

const BY_SLUG = new Map(WRITING_TASKS.map((task) => [task.slug, task]));

export function findWritingTask(slug: string) {
  return BY_SLUG.get(slug);
}
