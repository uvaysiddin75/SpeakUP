import { DAILY_PHRASES, DAILY_QUESTIONS } from "@/data/daily";
import { prisma } from "@/lib/prisma";

export const WORDS_PER_DAY = 5;
const DAY = 86_400_000;
const TASHKENT_OFFSET = 5 * 3_600_000;

/** Days change at midnight in Tashkent, where most learners are. */
export function dayNumber(date: Date) {
  return Math.floor((date.getTime() + TASHKENT_OFFSET) / DAY);
}

/** Older accounts also start from the first words, on the day this page appeared. */
const LAUNCH_DAY = dayNumber(new Date("2026-12-26T00:00:00+05:00"));

export async function getToday(userId: string, now = new Date()) {
  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    select: { name: true, username: true, createdAt: true, streak: true, lastActiveAt: true },
  });
  // Everyone starts from the first words on the day they join.
  const start = Math.max(dayNumber(user.createdAt), LAUNCH_DAY);
  const day = Math.max(0, dayNumber(now) - start);

  const wordFilter = { isPublished: true, topic: { isPublished: true } };
  const topicFilter = { isPublished: true };
  const [wordCount, topicCount, wordsLearned, testsPassed] = await Promise.all([
    prisma.vocabularyWord.count({ where: wordFilter }),
    prisma.vocabularyTopic.count({ where: topicFilter }),
    prisma.userVocabulary.count({ where: { userId, status: { in: ["learned", "mastered"] } } }),
    prisma.quizAttempt.count({ where: { userId, passed: true } }),
  ]);

  const pages = Math.max(1, Math.floor(wordCount / WORDS_PER_DAY));
  const [words, topics] = await Promise.all([
    prisma.vocabularyWord.findMany({
      where: wordFilter,
      orderBy: [{ topic: { levelCode: "asc" } }, { topic: { order: "asc" } }, { order: "asc" }, { id: "asc" }],
      skip: (day % pages) * WORDS_PER_DAY,
      take: WORDS_PER_DAY,
    }),
    prisma.vocabularyTopic.findMany({
      where: topicFilter,
      orderBy: [{ levelCode: "asc" }, { order: "asc" }, { id: "asc" }],
      skip: topicCount ? day % topicCount : 0,
      take: 1,
    }),
  ]);
  const learned = await prisma.userVocabulary.findMany({
    where: { userId, wordId: { in: words.map((word) => word.id) }, status: { in: ["learned", "mastered"] } },
    select: { wordId: true },
  });

  const active = user.lastActiveAt ? dayNumber(now) - dayNumber(user.lastActiveAt) <= 1 : false;
  const streak = active ? user.streak : 0;

  return {
    name: user.name ?? user.username,
    day: day + 1,
    streak,
    words,
    learnedIds: learned.map((item) => item.wordId),
    topic: topics[0] ?? null,
    phrase: DAILY_PHRASES[day % DAILY_PHRASES.length],
    question: DAILY_QUESTIONS[day % DAILY_QUESTIONS.length],
    badges: [
      { key: "streak3", value: streak, target: 3 },
      { key: "streak7", value: streak, target: 7 },
      { key: "streak30", value: streak, target: 30 },
      { key: "words10", value: wordsLearned, target: 10 },
      { key: "words50", value: wordsLearned, target: 50 },
      { key: "words200", value: wordsLearned, target: 200 },
      { key: "test1", value: testsPassed, target: 1 },
      { key: "test10", value: testsPassed, target: 10 },
    ] as const,
  };
}
