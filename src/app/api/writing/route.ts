import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { CRITERIA, parseFeedback, type Feedback } from "@/lib/writing-feedback";
import { getLevelAccess } from "@/services/level-access";
import { reviewSimply, reviewWithAi } from "@/services/writing-review";
import {
  CHECKS_PER_DAY,
  countRecentChecks,
  resolveTask,
  saveFeedback,
  saveWriting,
} from "@/services/writing-service";

export const runtime = "nodejs";
export const maxDuration = 60;

const schema = z.object({
  slug: z.string().max(60),
  text: z.string().trim().min(10).max(3000),
  language: z.enum(["en", "ru", "uz"]).default("en"),
});

/** Saves the learner's text and has it checked. The text is kept even if the check fails. */
export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await request.json().catch(() => null));
  const task = parsed.success ? resolveTask(parsed.data.slug) : null;
  if (!parsed.success || !task) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (!(await getLevelAccess())[task.level]?.open) {
    return NextResponse.json({ error: "locked" }, { status: 403 });
  }

  const { text, language } = parsed.data;
  const submission = await saveWriting(userId, task, text);
  const previous = parseFeedback(submission.aiFeedback);
  if (previous?.kind === "ai" && previous.text === text) {
    return NextResponse.json({ feedback: previous });
  }
  if ((await countRecentChecks(userId)) >= CHECKS_PER_DAY) {
    return NextResponse.json({ error: "limit" }, { status: 429 });
  }

  const review = await reviewWithAi({
    text,
    task: task.prompt,
    minWords: task.minWords,
    level: task.level.toUpperCase(),
    language,
  });
  const base = { text, previousTotal: previous?.total ?? null };
  let feedback: Feedback;
  if (review) {
    const { scores, ...rest } = review;
    const sum = CRITERIA.reduce((total, name) => total + scores[name], 0);
    feedback = { ...base, ...rest, kind: "ai", scores, total: Math.round((sum / 40) * 100) };
  } else {
    const mistakes = await reviewSimply(text, language);
    if (!mistakes) return NextResponse.json({ error: "unavailable" }, { status: 503 });
    feedback = {
      ...base,
      kind: "spelling",
      total: null,
      scores: null,
      mistakes,
      corrected: null,
      good: null,
      next: null,
      needsHelp: false,
    };
  }
  await saveFeedback(userId, submission.id, task.title, feedback);
  return NextResponse.json({ feedback });
}
