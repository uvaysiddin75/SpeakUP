import { NextResponse } from "next/server";
import type { CefrCode } from "@prisma/client";
import { z } from "zod";
import { auth } from "@/auth";
import { findLesson } from "@/data/grammar";
import { prisma } from "@/lib/prisma";
import { recordMeaningfulActivity } from "@/services/progress-service";

export const runtime = "nodejs";

const schema = z.object({ slug: z.string().max(60), text: z.string().trim().min(10).max(3000) });

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await request.json().catch(() => null));
  const found = parsed.success ? findLesson(parsed.data.slug) : undefined;
  if (!parsed.success || !found) return NextResponse.json({ error: "Invalid" }, { status: 400 });

  const { slug, text } = parsed.data;
  const { lesson } = found;
  const levelCode = found.level.toUpperCase() as CefrCode;
  const values = { title: lesson.title, prompt: lesson.extra.task.en, minWords: 10 };
  const task = await prisma.writingTask.upsert({
    where: { levelCode_slug: { levelCode, slug } },
    update: values,
    create: { levelCode, slug, ...values },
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
