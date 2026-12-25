import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { getA1Lesson } from "@/data/a1";
import { A1_EXTRA } from "@/data/a1/extra";
import { prisma } from "@/lib/prisma";
import { recordMeaningfulActivity } from "@/services/progress-service";

export const runtime = "nodejs";

const schema = z.object({ slug: z.string().max(60), text: z.string().trim().min(10).max(3000) });

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await request.json().catch(() => null));
  const lesson = parsed.success ? getA1Lesson(parsed.data.slug) : undefined;
  if (!parsed.success || !lesson) return NextResponse.json({ error: "Invalid" }, { status: 400 });

  const { slug, text } = parsed.data;
  const values = { title: lesson.title, prompt: A1_EXTRA[slug].task.en, minWords: 10 };
  const task = await prisma.writingTask.upsert({
    where: { levelCode_slug: { levelCode: "A1", slug } },
    update: values,
    create: { levelCode: "A1", slug, ...values },
  });
  const data = { content: text, wordCount: text.split(/\s+/).length, charCount: text.length };
  // One current text per task: saving again replaces it.
  const existing = await prisma.writingSubmission.findFirst({ where: { userId, taskId: task.id } });
  if (existing) {
    await prisma.writingSubmission.update({ where: { id: existing.id }, data });
  } else {
    await prisma.writingSubmission.create({ data: { userId, taskId: task.id, ...data } });
  }
  await recordMeaningfulActivity(userId, { type: "writing_saved", title: `Writing: ${lesson.title}` });
  return NextResponse.json({ ok: true });
}
