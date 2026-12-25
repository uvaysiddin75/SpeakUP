import { cachedContent } from "@/lib/content-cache";
import { prisma } from "@/lib/prisma";

const MAX_WORDS = 10;

/** Dictionary words that appear in a lesson text, in the order of the text. */
export const getLessonWords = cachedContent("words", async (text: string) => {
  const tokens = [...new Set(text.toLowerCase().match(/[a-z]{4,}/g) ?? [])];
  const forms = new Map<string, number>();
  tokens.forEach((token, index) => {
    forms.set(token, index);
    if (token.endsWith("s") && !forms.has(token.slice(0, -1))) forms.set(token.slice(0, -1), index);
  });
  const rows = await prisma.vocabularyWord.findMany({
    where: {
      isPublished: true,
      word: { in: [...forms.keys()], mode: "insensitive" },
      partOfSpeech: { in: ["noun", "verb", "adjective"] },
    },
    orderBy: { levelCode: "asc" },
    select: { word: true, translationRu: true, translationUz: true },
  });
  const unique = new Map(rows.map((row) => [row.word.toLowerCase(), row]));
  return [...unique]
    .sort(([a], [b]) => (forms.get(a) ?? 0) - (forms.get(b) ?? 0))
    .slice(0, MAX_WORDS)
    .map(([, row]) => ({
      word: row.word,
      meaning: `${row.translationRu} · ${row.translationUz}`,
    }));
});
