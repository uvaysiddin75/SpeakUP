import { createHash } from "node:crypto";
import type { Prisma, PrismaClient } from "@prisma/client";
import { A1_UNITS } from "@/data/a1";
import type { A1Lesson } from "@/data/a1/types";
import { CATEGORY_META, LEVEL_META, PASSING_SCORE } from "@/lib/curriculum";

function stableId(prefix: string, key: string) {
  return `${prefix}_${createHash("sha256").update(key).digest("hex").slice(0, 24)}`;
}

/** Same order on every run, but the right answer is not always first. */
function mixed(options: string[], key: string) {
  return [...options].sort((a, b) =>
    stableId("o", `${key}:${a}`).localeCompare(stableId("o", `${key}:${b}`)),
  );
}

type Item = { prompt: string; options: string[]; correctAnswer: string; explanation: string };

export function lessonQuestions(lesson: A1Lesson): Item[] {
  const gaps = lesson.gaps.map(([sentence, right, ...wrong]) => ({
    prompt: `Choose the right word: ${sentence}`,
    options: mixed([right, ...wrong], sentence),
    correctAnswer: right,
    explanation: sentence.replace("___", right),
  }));
  const picks = lesson.picks.map(([right, ...wrong]) => ({
    prompt: "Which one is correct?",
    options: mixed([right, ...wrong], right),
    correctAnswer: right,
    explanation: right,
  }));
  return [...gaps, ...picks];
}

export function lessonPractice(lesson: A1Lesson): Item[] {
  return lesson.examples.map(([en, ru, uz], index) => {
    const others = lesson.examples.filter((_, i) => i !== index).map(([text]) => text);
    return {
      prompt: `${ru} / ${uz}`,
      options: mixed([en, ...mixed(others, en).slice(0, 3)], en),
      correctAnswer: en,
      explanation: en,
    };
  });
}

/**
 * Publishes the hand-written A1 grammar and hides every other course topic.
 * Nothing is deleted from learners' progress, and it is safe to run again.
 */
export async function publishA1(prisma: PrismaClient) {
  const meta = LEVEL_META[0];
  const level = await prisma.level.upsert({
    where: { code: meta.code },
    update: { isPublished: true },
    create: {
      id: stableId("lvl", meta.code),
      code: meta.code,
      slug: meta.slug,
      name: meta.name,
      description: meta.description,
      order: meta.order,
    },
  });
  const grammar = CATEGORY_META.GRAMMAR;
  const category = await prisma.category.upsert({
    where: { levelId_type: { levelId: level.id, type: "GRAMMAR" } },
    update: { isPublished: true },
    create: {
      id: stableId("cat", `${meta.code}:GRAMMAR`),
      levelId: level.id,
      type: "GRAMMAR",
      slug: grammar.slug,
      name: grammar.name,
      description: grammar.description,
      order: 1,
    },
  });

  async function saveQuiz(
    id: string,
    data: Omit<Prisma.QuizUncheckedCreateInput, "id" | "passScore" | "isPublished">,
    questionIds: string[],
  ) {
    const values = { ...data, passScore: PASSING_SCORE, isPublished: true };
    await prisma.quiz.upsert({ where: { id }, update: values, create: { id, ...values } });
    await prisma.$transaction([
      prisma.quizQuestion.deleteMany({ where: { quizId: id } }),
      prisma.quizQuestion.createMany({
        data: questionIds.map((questionId, order) => ({ quizId: id, questionId, order })),
      }),
    ]);
  }

  const topicIds: string[] = [];
  const quizIds: string[] = [];
  const allQuestions: string[] = [];

  for (const [unitIndex, unit] of A1_UNITS.entries()) {
    const topicData = {
      title: unit.title,
      description: unit.description,
      order: unitIndex + 1,
      isPublished: true,
    };
    const topic = await prisma.topic.upsert({
      where: { categoryId_slug: { categoryId: category.id, slug: unit.slug } },
      update: topicData,
      create: {
        id: stableId("top", `A1:GRAMMAR:${unit.slug}`),
        categoryId: category.id,
        slug: unit.slug,
        ...topicData,
      },
    });
    topicIds.push(topic.id);
    const unitQuestions: string[] = [];

    for (const [index, lesson] of unit.lessons.entries()) {
      const subtopicData = {
        title: lesson.title,
        description: lesson.goal.en,
        order: index + 1,
        isPublished: true,
      };
      const subtopic = await prisma.subtopic.upsert({
        where: { topicId_slug: { topicId: topic.id, slug: lesson.slug } },
        update: subtopicData,
        create: {
          id: stableId("sub", `A1:GRAMMAR:${unit.slug}:${lesson.slug}`),
          topicId: topic.id,
          slug: lesson.slug,
          ...subtopicData,
        },
      });

      const lessonData = {
        explanation: lesson.rule.en,
        examples: lesson.examples.map(([en, ru, uz]) => ({ en, ru, uz })),
        estimatedMin: 10,
      };
      await prisma.lesson.upsert({
        where: { subtopicId: subtopic.id },
        update: lessonData,
        create: { subtopicId: subtopic.id, ...lessonData },
      });

      const practice = await prisma.practice.upsert({
        where: { subtopicId: subtopic.id },
        update: { title: lesson.title },
        create: { subtopicId: subtopic.id, title: lesson.title },
      });
      await prisma.$transaction([
        prisma.practiceItem.deleteMany({ where: { practiceId: practice.id } }),
        prisma.practiceItem.createMany({
          data: lessonPractice(lesson).map((item, order) => ({
            practiceId: practice.id,
            type: "MULTIPLE_CHOICE" as const,
            order,
            ...item,
          })),
        }),
      ]);

      // The id depends on the text, so an edited question becomes a new one
      // and old attempts still point at what the learner really saw.
      const rows = lessonQuestions(lesson).map((item) => ({
        id: stableId("q", `${subtopic.id}:${JSON.stringify(item)}`),
        subtopicId: subtopic.id,
        type: "MULTIPLE_CHOICE" as const,
        tags: [unit.slug, lesson.slug],
        ...item,
      }));
      await prisma.question.createMany({ data: rows, skipDuplicates: true });
      const ids = rows.map((row) => row.id);
      unitQuestions.push(...ids);

      const quizId = stableId("quiz", `sub:${subtopic.id}`);
      quizIds.push(quizId);
      await saveQuiz(
        quizId,
        {
          type: "SUBTOPIC",
          title: lesson.title,
          questionCount: ids.length,
          levelId: level.id,
          categoryId: category.id,
          topicId: topic.id,
          subtopicId: subtopic.id,
        },
        ids,
      );
    }

    // The player draws questionCount random questions from everything attached.
    const topicQuizId = stableId("quiz", `topic:${topic.id}`);
    quizIds.push(topicQuizId);
    await saveQuiz(
      topicQuizId,
      {
        type: "TOPIC_FINAL",
        title: `${unit.title}: final test`,
        questionCount: 20,
        levelId: level.id,
        categoryId: category.id,
        topicId: topic.id,
      },
      unitQuestions,
    );
    allQuestions.push(...unitQuestions);
  }

  const levelQuizId = stableId("quiz", `level:${level.id}`);
  quizIds.push(levelQuizId);
  await saveQuiz(
    levelQuizId,
    { type: "LEVEL_FINAL", title: "A1 final test", questionCount: 30, levelId: level.id },
    allQuestions,
  );

  // Hide the generated lessons and their tests.
  await prisma.topic.updateMany({
    where: { id: { notIn: topicIds } },
    data: { isPublished: false },
  });
  await prisma.category.updateMany({
    where: { id: { not: category.id } },
    data: { isPublished: false },
  });
  const hidden = await prisma.quiz.updateMany({
    where: { id: { notIn: quizIds }, levelId: { not: null } },
    data: { isPublished: false },
  });

  return {
    units: A1_UNITS.length,
    lessons: A1_UNITS.reduce((sum, unit) => sum + unit.lessons.length, 0),
    questions: allQuestions.length,
    hiddenTests: hidden.count,
  };
}
