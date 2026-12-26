import type { Text } from "@/data/grammar/types";
import type { OwnWritingType, WritingLevel, WritingTaskItem } from "./types";

/**
 * Tasks are written as plain text, one task per block:
 *   # title in English|Russian|Uzbek
 *   ? the task (en|ru|uz)
 *   - a step of the plan (en|ru|uz), three times
 *   ~ useful phrases / separated / by slashes
 *   = the example answer
 */
export type WritingPack = Partial<Record<OwnWritingType, string>>;

const MIN_WORDS: Record<WritingLevel, number> = { a1: 25, a2: 45, b1: 80, b2: 100, c1: 120, c2: 140 };

function text(line: string): Text {
  const [en, ru, uz, ...rest] = line.split("|").map((part) => part.trim());
  if (!en || !ru || !uz || rest.length) throw new Error(`Writing task needs en|ru|uz: ${line}`);
  return { en, ru, uz };
}

/** The address comes from the English title, so changing a title loses the saved texts. */
function slugOf(level: string, title: string) {
  const words = title.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `w-${level}-${words}`;
}

export function parsePack(level: WritingLevel, pack: WritingPack): WritingTaskItem[] {
  return Object.entries(pack).flatMap(([type, source]) =>
    source
      .trim()
      .split(/\n\s*\n/)
      .map((block) => {
        const lines = block.trim().split("\n");
        const all = (mark: string) =>
          lines.filter((line) => line.startsWith(`${mark} `)).map((line) => line.slice(2));
        const title = text(all("#")[0] ?? "");
        return {
          slug: slugOf(level, title.en),
          level,
          type: type as OwnWritingType,
          minWords: MIN_WORDS[level],
          title,
          task: text(all("?")[0] ?? ""),
          plan: all("-").map(text),
          phrases: (all("~")[0] ?? "").split(" / ").map((phrase) => phrase.trim()),
          model: all("=").join("\n\n"),
        };
      }),
  );
}
