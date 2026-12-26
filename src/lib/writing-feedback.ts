import { z } from "zod";

/** Shared by the server and the browser. */
export const CRITERIA = ["task", "grammar", "vocabulary", "structure"] as const;

const mistake = z.object({ original: z.string(), fixed: z.string(), why: z.string() });
export type Mistake = z.infer<typeof mistake>;

/** What the AI returns. */
export const aiResultSchema = z.object({
  scores: z.object({
    task: z.number(),
    grammar: z.number(),
    vocabulary: z.number(),
    structure: z.number(),
  }),
  mistakes: z.array(mistake),
  corrected: z.string(),
  good: z.string(),
  next: z.string(),
  needsHelp: z.boolean(),
});
export type AiResult = z.infer<typeof aiResultSchema>;

/** What we store with the text. */
export const feedbackSchema = z.object({
  /** "ai" is a full review; "spelling" is the simple check used when no AI is available. */
  kind: z.enum(["ai", "spelling"]),
  text: z.string(),
  total: z.number().nullable(),
  previousTotal: z.number().nullable(),
  scores: aiResultSchema.shape.scores.nullable(),
  mistakes: z.array(mistake),
  corrected: z.string().nullable(),
  good: z.string().nullable(),
  next: z.string().nullable(),
  needsHelp: z.boolean(),
});
export type Feedback = z.infer<typeof feedbackSchema>;

export function parseFeedback(value: string | null | undefined): Feedback | null {
  if (!value) return null;
  try {
    return feedbackSchema.parse(JSON.parse(value));
  } catch {
    return null;
  }
}

export type TextPart = { text: string; mistake?: number };

/** Splits the text so that every mistake found in it can be marked in place. */
export function markText(text: string, mistakes: Mistake[]): TextPart[] {
  const found: { start: number; end: number; index: number }[] = [];
  mistakes.forEach(({ original }, index) => {
    if (!original) return;
    let start = text.indexOf(original);
    while (start >= 0) {
      const end = start + original.length;
      const wholeWord =
        !/\w/.test(text[start - 1] ?? "") || !/\w/.test(original[0] ?? "");
      if (wholeWord && !found.some((item) => start < item.end && end > item.start)) {
        found.push({ start, end, index });
        return;
      }
      start = text.indexOf(original, start + 1);
    }
  });
  found.sort((a, b) => a.start - b.start);
  const parts: TextPart[] = [];
  let position = 0;
  for (const { start, end, index } of found) {
    if (start > position) parts.push({ text: text.slice(position, start) });
    parts.push({ text: text.slice(start, end), mistake: index });
    position = end;
  }
  if (position < text.length) parts.push({ text: text.slice(position) });
  return parts;
}
