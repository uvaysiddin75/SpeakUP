import { createHash } from "node:crypto";
import type { Prisma, PrismaClient } from "@prisma/client";
import { GRAMMAR } from "@/data/grammar";
import { rulePages } from "@/data/grammar/book";
import type { FullLesson } from "@/data/grammar/types";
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

export function lessonQuestions(lesson: FullLesson): Item[] {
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

export function lessonPractice(lesson: FullLesson): Item[] {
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

async function saveQuiz(
  prisma: PrismaClient,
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

async function saveCategory(prisma: PrismaClient, slug: string) {
  const meta = LEVEL_META.find((item) => item.slug === slug)!;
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
  return { level, category };
}

/** Publishes one unit: its lessons, practice and tests. Safe to run again. */
export async function publishUnit(prisma: PrismaClient, slug: string, unitIndex: number) {
  const unit = GRAMMAR[slug]?.[unitIndex];
  if (!unit) throw new Error(`No unit ${unitIndex} in ${slug}`);
  const { level, category } = await saveCategory(prisma, slug);
  const topicData = {
    title: unit.title,
    description: unit.description,
    order: unitIndex + 1,
    difficulty:
      slug === "a1" ? ("EASY" as const) : slug === "a2" || slug === "b1" ? ("MEDIUM" as const) : ("HARD" as const),
    isPublished: true,
  };
  const topic = await prisma.topic.upsert({
    where: { categoryId_slug: { categoryId: category.id, slug: unit.slug } },
    update: topicData,
    create: {
      id: stableId("top", `${level.code}:GRAMMAR:${unit.slug}`),
      categoryId: category.id,
      slug: unit.slug,
      ...topicData,
    },
  });

  const perLesson = await Promise.all(
    unit.lessons.map(async (lesson, index) => {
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
          id: stableId("sub", `${level.code}:GRAMMAR:${unit.slug}:${lesson.slug}`),
          topicId: topic.id,
          slug: lesson.slug,
          ...subtopicData,
        },
      });

      const lessonData = {
        explanation: rulePages(lesson.rule.en).join("\n\n"),
        examples: lesson.examples.map(([en, ru, uz]) => ({ en, ru, uz })),
        estimatedMin: 20,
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

      const quizId = stableId("quiz", `sub:${subtopic.id}`);
      await saveQuiz(
          prisma,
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
      return ids;
    }),
  );

  // The player draws questionCount random questions from everything attached.
  const topicQuizId = stableId("quiz", `topic:${topic.id}`);
  await saveQuiz(
    prisma,
    topicQuizId,
    {
      type: "TOPIC_FINAL",
      title: `${unit.title}: final test`,
      questionCount: 20,
      levelId: level.id,
      categoryId: category.id,
      topicId: topic.id,
    },
    perLesson.flat(),
  );
  return { lessons: unit.lessons.length, questions: perLesson.flat().length };
}

/**
 * Builds the final test of each level and hides every course topic that is not
 * in the book. Nothing is deleted from learners' progress.
 */
export async function finishGrammar(prisma: PrismaClient) {
  const topicIds: string[] = [];
  const quizIds: string[] = [];
  const categoryIds: string[] = [];
  for (const [slug, units] of Object.entries(GRAMMAR)) {
    const { level, category } = await saveCategory(prisma, slug);
    categoryIds.push(category.id);
    const topics = await prisma.topic.findMany({
      where: { categoryId: category.id, slug: { in: units.map((unit) => unit.slug) } },
      select: { id: true, subtopics: { select: { id: true, slug: true } } },
    });
    if (topics.length !== units.length) throw new Error(`Publish every unit of ${slug} first`);
    const lessonSlugs = new Set(units.flatMap((unit) => unit.lessons.map((lesson) => lesson.slug)));
    const topicQuizIds = topics.map((topic) => stableId("quiz", `topic:${topic.id}`));
    topicIds.push(...topics.map((topic) => topic.id));
    quizIds.push(
      ...topicQuizIds,
      ...topics.flatMap((topic) =>
        topic.subtopics
          .filter((subtopic) => lessonSlugs.has(subtopic.slug))
          .map((subtopic) => stableId("quiz", `sub:${subtopic.id}`)),
      ),
    );

    const questions = await prisma.quizQuestion.findMany({
      where: { quizId: { in: topicQuizIds } },
      select: { questionId: true },
    });
    const levelQuizId = stableId("quiz", `level:${level.id}`);
    quizIds.push(levelQuizId);
    await saveQuiz(
      prisma,
      levelQuizId,
      { type: "LEVEL_FINAL", title: `${level.code} final test`, questionCount: 30, levelId: level.id },
      questions.map((question) => question.questionId),
    );
  }

  await prisma.topic.updateMany({
    where: { id: { notIn: topicIds } },
    data: { isPublished: false },
  });
  await prisma.category.updateMany({
    where: { id: { notIn: categoryIds } },
    data: { isPublished: false },
  });
  const hidden = await prisma.quiz.updateMany({
    where: { id: { notIn: quizIds }, levelId: { not: null } },
    data: { isPublished: false },
  });
  return { hiddenTests: hidden.count };
}

export async function publishGrammar(prisma: PrismaClient) {
  for (const [slug, units] of Object.entries(GRAMMAR)) {
    for (const index of units.keys()) await publishUnit(prisma, slug, index);
  }
  return finishGrammar(prisma);
}
