import type { Text } from "@/data/grammar/types";

/** Writing types; each has its own tab. "sentences" are the tasks of the grammar lessons. */
export const WRITING_TYPES = ["messages", "descriptions", "stories", "opinions", "sentences"] as const;
export type WritingType = (typeof WRITING_TYPES)[number];
export type OwnWritingType = Exclude<WritingType, "sentences">;
export type WritingLevel = "a1" | "a2" | "b1" | "b2" | "c1" | "c2";

export interface WritingTaskItem {
  slug: string;
  level: WritingLevel;
  type: OwnWritingType;
  minWords: number;
  title: Text;
  task: Text;
  /** Three steps to follow */
  plan: Text[];
  phrases: string[];
  model: string;
}
