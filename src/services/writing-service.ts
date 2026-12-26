import type { CefrCode } from "@prisma/client";
import { findLesson } from "@/data/grammar";
import { findWritingTask } from "@/data/writing";
import { prisma } from "@/lib/prisma";
import { parseFeedback, type Feedback } from "@/lib/writing-feedback";
import { recordMeaningfulActivity } from "@/services/progress-service";

const SENTENCES_MIN_WORDS = 15;
export const CHECKS_PER_DAY = 15;

export type SavedWriting = { text: string; feedback: Feedback | null };

/** The learner's current text for each writing task, by slug. */
export async function getSavedWriting(userId: string): Promise<Record<string, SavedWriting>> {
  const rows = await prisma.writingSubmission.findMany({
    where: { userId },
    orderBy: { updatedAt: "asc" },
    select: { content: true, aiFeedback: true, task: { select: { slug: true } } },
  });
  return Object.fromEntries(
    rows.map((row) => [
      row.task.slug,
      { text: row.content, feedback: parseFeedback(row.aiFeedback) },
    ]),
  );
}

/** A task of its own or the writing task of a grammar lesson. */
export function resolveTask(slug: string) {
  const own = findWritingTask(slug);
  if (own) {
    return { slug, level: own.level, title: own.title.en, prompt: own.task.en, minWords: own.minWords };
  }
  const found = findLesson(slug);
  if (!found) return null;
  const { level, lesson } = found;
  return {
    slug,
    level,
    title: lesson.title,
    prompt: lesson.extra.task.en,
    minWords: SENTENCES_MIN_WORDS,
  };
}

export type ResolvedTask = NonNullable<ReturnType<typeof resolveTask>>;

/** Keeps one current text per task: saving again replaces it. */
export async function saveWriting(userId: string, task: ResolvedTask, text: string) {
  const levelCode = task.level.toUpperCase() as CefrCode;
  const values = { title: task.title, prompt: task.prompt, minWords: task.minWords };
  const { id: taskId } = await prisma.writingTask.upsert({
    where: { levelCode_slug: { levelCode, slug: task.slug } },
    update: values,
    create: { levelCode, slug: task.slug, ...values },
  });
  const data = { content: text, wordCount: text.split(/\s+/).length, charCount: text.length };
  const existing = await prisma.writingSubmission.findFirst({ where: { userId, taskId } });
  return existing
    ? prisma.writingSubmission.update({ where: { id: existing.id }, data })
    : prisma.writingSubmission.create({ data: { userId, taskId, ...data } });
}

export async function countRecentChecks(userId: string) {
  return prisma.userActivity.count({
    where: {
      userId,
      type: "writing_checked",
      createdAt: { gt: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    },
  });
}

export async function saveFeedback(
  userId: string,
  submissionId: string,
  title: string,
  feedback: Feedback,
) {
  await prisma.writingSubmission.update({
    where: { id: submissionId },
    data: {
      aiFeedback: JSON.stringify(feedback),
      feedbackStatus: feedback.kind === "ai" ? "AI_REVIEWED" : "REVIEWED",
    },
  });
  await recordMeaningfulActivity(userId, {
    type: "writing_checked",
    title: `Checked text — ${title}`,
    description: feedback.total === null ? undefined : `${feedback.total}/100`,
  });
}
