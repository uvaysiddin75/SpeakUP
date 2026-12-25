import { prisma } from "@/lib/prisma";
import { READY_LEVELS } from "@/lib/curriculum";

export interface SearchResult {
  id: string;
  level: string;
  title: string;
  note?: string;
  kind: "Lesson" | "Word" | "Vocabulary" | "Reading" | "Listening";
  href: string;
}

export async function searchContent(query: string): Promise<SearchResult[]> {
  const like = { contains: query, mode: "insensitive" as const };
  const [lessons, topics, words, reading, listening] = await Promise.all([
    prisma.subtopic.findMany({
      where: {
        isPublished: true,
        OR: [{ title: like }, { description: like }, { topic: { title: like } }],
        topic: {
          isPublished: true,
          category: { isPublished: true, level: { slug: { in: [...READY_LEVELS] } } },
        },
      },
      include: { topic: { include: { category: { include: { level: true } } } } },
      take: 10,
    }),
    prisma.vocabularyTopic.findMany({ where: { isPublished: true, title: like }, orderBy: [{ levelCode: "asc" }, { order: "asc" }], take: 8 }),
    prisma.vocabularyWord.findMany({
      where: {
        isPublished: true,
        topic: { isPublished: true },
        OR: [{ word: like }, { translationRu: like }, { translationUz: like }],
      },
      include: { topic: true },
      orderBy: { levelCode: "asc" },
      take: 20,
    }),
    prisma.readingText.findMany({ where: { isPublished: true, OR: [{ title: like }, { text: like }] }, orderBy: [{ levelCode: "asc" }, { order: "asc" }], take: 8 }),
    prisma.listeningTask.findMany({ where: { isPublished: true, title: like }, orderBy: [{ levelCode: "asc" }, { order: "asc" }], take: 8 }),
  ]);

  return [
    ...lessons.map((item) => {
      const { category } = item.topic;
      return {
        id: item.id,
        level: category.level.code,
        title: item.title,
        note: item.description,
        kind: "Lesson" as const,
        href: `/courses/${category.level.slug}/${category.slug}/${item.topic.slug}/${item.slug}`,
      };
    }),
    ...words.flatMap((item) =>
      item.topic
        ? [{
            id: item.id,
            level: item.topic.levelCode,
            title: item.word,
            note: `${item.translationRu} · ${item.translationUz}`,
            kind: "Word" as const,
            href: `/vocabulary/${item.topic.levelCode.toLowerCase()}/${item.topic.slug}`,
          }]
        : [],
    ),
    ...topics.map((item) => ({ id: item.id, level: item.levelCode, title: item.title, kind: "Vocabulary" as const, href: `/vocabulary/${item.levelCode.toLowerCase()}/${item.slug}` })),
    ...reading.map((item) => ({ id: item.id, level: item.levelCode, title: item.title, kind: "Reading" as const, href: `/reading/${item.levelCode.toLowerCase()}/${item.slug}` })),
    ...listening.map((item) => ({ id: item.id, level: item.levelCode, title: item.title, kind: "Listening" as const, href: `/listening/${item.levelCode.toLowerCase()}/${item.slug}` })),
  ];
}
