import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { findStudyLesson } from "@/data/study";
import { completeStudyLesson } from "@/services/study-service";

const schema = z.object({ course: z.string().max(40), lesson: z.string().max(80) });

/** Marks a lesson as finished. The page calls it when every question is answered correctly. */
export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await request.json().catch(() => null));
  const found = parsed.success ? findStudyLesson(parsed.data.course, parsed.data.lesson) : null;
  if (!found) return NextResponse.json({ error: "invalid" }, { status: 400 });

  await completeStudyLesson(userId, found.course, found.lesson);
  return NextResponse.json({ ok: true });
}
