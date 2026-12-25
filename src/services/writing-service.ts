import { prisma } from "@/lib/prisma";

/** The learner's current text for each A1 writing task, by lesson slug. */
export async function getSavedWriting(userId: string): Promise<Record<string, string>> {
  const rows = await prisma.writingSubmission.findMany({
    where: { userId, task: { levelCode: "A1" } },
    orderBy: { updatedAt: "asc" },
    select: { content: true, task: { select: { slug: true } } },
  });
  return Object.fromEntries(rows.map((row) => [row.task.slug, row.content]));
}
