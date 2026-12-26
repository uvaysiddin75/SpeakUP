import { createHash } from "node:crypto";
import type { CefrCode, PrismaClient } from "@prisma/client";
import { A1_LISTENING, A1_READING } from "@/data/texts/a1";
import { A2_LISTENING, A2_READING } from "@/data/texts/a2";
import { B1_LISTENING, B1_READING } from "@/data/texts/b1";
import { B2_LISTENING, B2_READING, B2_SPEAKING } from "@/data/texts/b2";
import { C1_LISTENING, C1_READING, C1_SPEAKING } from "@/data/texts/c1";
import { C2_LISTENING, C2_READING, C2_SPEAKING } from "@/data/texts/c2";
import { A1_SPEAKING, A2_SPEAKING, B1_SPEAKING, type SpeakingItem } from "@/data/texts/speaking";
import type { PracticeText } from "@/data/texts/types";
import { PASSING_SCORE } from "@/lib/curriculum";

function stableId(prefix: string, key: string) {
  return `${prefix}_${createHash("sha256").update(key).digest("hex").slice(0, 24)}`;
}

const LEVELS: {
  code: CefrCode;
  reading: PracticeText[];
  listening: PracticeText[];
  speaking: SpeakingItem[];
}[] = [
  { code: "A1", reading: A1_READING, listening: A1_LISTENING, speaking: A1_SPEAKING },
  { code: "A2", reading: A2_READING, listening: A2_LISTENING, speaking: A2_SPEAKING },
  { code: "B1", reading: B1_READING, listening: B1_LISTENING, speaking: B1_SPEAKING },
  { code: "B2", reading: B2_READING, listening: B2_LISTENING, speaking: B2_SPEAKING },
  { code: "C1", reading: C1_READING, listening: C1_LISTENING, speaking: C1_SPEAKING },
  { code: "C2", reading: C2_READING, listening: C2_LISTENING, speaking: C2_SPEAKING },
];

function difficultyOf(level: CefrCode) {
  if (level === "A1") return "EASY" as const;
  return level === "A2" || level === "B1" ? ("MEDIUM" as const) : ("HARD" as const);
}

/** Publishes the written reading and listening texts and hides the generated ones. */
export async function publishTexts(prisma: PrismaClient) {
  const keepReading: string[] = [];
  const keepListening: string[] = [];

  async function publish(
    kind: "reading" | "listening",
    levelCode: CefrCode,
    item: PracticeText,
    order: number,
  ) {
    const vocabulary = item.words.map(([word, ru, uz]) => ({ word, meaning: `${ru} · ${uz}` }));
    const where = { levelCode_slug: { levelCode, slug: item.slug } };
    const common = {
      title: item.title,
      description: null,
      vocabulary,
      difficulty: difficultyOf(levelCode),
      order,
      isPublished: true,
    };
    const rows = item.questions.map(([prompt, right, ...wrong], index) => ({
      type: "MULTIPLE_CHOICE" as const,
      prompt,
      options: [right, ...wrong].sort((a, b) => a.localeCompare(b)),
      correctAnswer: right,
      explanation: null,
      order: index + 1,
    }));

    let link: { readingTextId: string } | { listeningTaskId: string };
    if (kind === "reading") {
      const data = { ...common, text: item.text, importantWords: [] };
      const text = await prisma.readingText.upsert({
        where,
        update: data,
        create: { levelCode, slug: item.slug, ...data },
      });
      await prisma.$transaction([
        prisma.readingQuestion.deleteMany({ where: { readingId: text.id } }),
        prisma.readingQuestion.createMany({ data: rows.map((row) => ({ readingId: text.id, ...row })) }),
      ]);
      keepReading.push(text.id);
      link = { readingTextId: text.id };
    } else {
      const data = {
        ...common,
        transcript: item.text,
        durationSec: Math.round(item.text.split(/\s+/).length / 2.2),
      };
      const task = await prisma.listeningTask.upsert({
        where,
        update: data,
        create: { levelCode, slug: item.slug, ...data },
      });
      await prisma.$transaction([
        prisma.listeningQuestion.deleteMany({ where: { listeningId: task.id } }),
        prisma.listeningQuestion.createMany({ data: rows.map((row) => ({ listeningId: task.id, ...row })) }),
      ]);
      keepListening.push(task.id);
      link = { listeningTaskId: task.id };
    }

    const quiz = {
      type: "TOPIC_FINAL" as const,
      title: item.title,
      questionCount: rows.length,
      passScore: PASSING_SCORE,
      isPublished: true,
    };
    const { id: quizId } = await prisma.quiz.upsert({
      where: link as { readingTextId: string },
      update: quiz,
      create: { ...quiz, ...link },
    });
    const questions = rows.map((row) => ({
      id: stableId("tq", `${kind}:${levelCode}:${item.slug}:${row.prompt}:${row.options.join("|")}:${row.correctAnswer}`),
      tags: [kind, item.slug],
      type: row.type,
      prompt: row.prompt,
      options: row.options,
      correctAnswer: row.correctAnswer,
    }));
    await prisma.$transaction([
      prisma.question.createMany({ data: questions, skipDuplicates: true }),
      prisma.quizQuestion.deleteMany({ where: { quizId } }),
      prisma.quizQuestion.createMany({
        data: questions.map((question, index) => ({ quizId, questionId: question.id, order: index })),
      }),
    ]);
  }

  const jobs = LEVELS.flatMap(({ code, reading, listening }) => [
    ...reading.map((item, i) => () => publish("reading", code, item, i + 1)),
    ...listening.map((item, i) => () => publish("listening", code, item, i + 1)),
  ]);
  for (let i = 0; i < jobs.length; i += 4) {
    await Promise.all(jobs.slice(i, i + 4).map((job) => job()));
  }

  await prisma.readingText.updateMany({ where: { id: { notIn: keepReading } }, data: { isPublished: false } });
  await prisma.listeningTask.updateMany({ where: { id: { notIn: keepListening } }, data: { isPublished: false } });
  await prisma.quiz.updateMany({
    where: {
      OR: [
        { readingTextId: { not: null, notIn: keepReading } },
        { listeningTaskId: { not: null, notIn: keepListening } },
      ],
    },
    data: { isPublished: false },
  });

  const speaking = LEVELS.flatMap(({ code, speaking: items }) =>
    items.map((item, i) => ({ item, levelCode: code, order: i + 1 })),
  );
  const tasks = await prisma.$transaction(
    speaking.map(({ item, levelCode, order }) => {
      const data = {
        title: item.title,
        prompt: item.task[0],
        instructions: `${item.task[1]}\n${item.task[2]}`,
        usefulVocabulary: item.words.map(([word, ru, uz]) => `${word} — ${ru} · ${uz}`),
        usefulPhrases: item.phrases,
        exampleAnswer: item.example,
        timerSec: item.seconds,
        tips: null,
        difficulty: difficultyOf(levelCode),
        order,
        isPublished: true,
      };
      return prisma.speakingTask.upsert({
        where: { levelCode_slug: { levelCode, slug: item.slug } },
        update: data,
        create: { levelCode, slug: item.slug, ...data },
      });
    }),
  );
  await prisma.speakingTask.updateMany({
    where: { id: { notIn: tasks.map((task) => task.id) } },
    data: { isPublished: false },
  });
  // Older rows hold an Uzbek apostrophe that was saved in the wrong encoding.
  const broken = "\u0432\u0402\u0098";
  const [words] = await prisma.$transaction([
    prisma.$executeRaw`UPDATE "VocabularyWord" SET "translationUz" = replace("translationUz", ${broken}, '‘') WHERE position(${broken} in "translationUz") > 0`,
    prisma.$executeRaw`UPDATE "Question" SET
      "prompt" = replace("prompt", ${broken}, '‘'),
      "explanation" = replace("explanation", ${broken}, '‘'),
      "options" = replace("options"::text, ${broken}, '‘')::jsonb,
      "correctAnswer" = replace("correctAnswer"::text, ${broken}, '‘')::jsonb
      WHERE position(${broken} in concat("prompt", "explanation", "options"::text, "correctAnswer"::text)) > 0`,
  ]);
  return { repairedWords: words, texts: jobs.length, speaking: tasks.length };
}
