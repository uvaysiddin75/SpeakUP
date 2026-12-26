import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { explainQuestion, explainStudyAnswer } from "@/services/ai-explanation";
import { getPracticeFacts, getQuestionFacts } from "@/services/lesson-explanation";

export const runtime = "nodejs";
export const maxDuration = 45;

const language = z.enum(["en", "ru", "uz"]).default("en");
const schema = z.discriminatedUnion("source", [
  z.object({
    source: z.enum(["quiz", "practice"]),
    id: z.string().min(1).max(100),
    answer: z.string().max(300),
    language,
  }),
  z.object({
    source: z.literal("study"),
    course: z.string().max(40),
    lesson: z.string().max(60),
    index: z.number().int().min(0).max(30),
    answer: z.string().min(1).max(4000),
    result: z.string().max(1000).optional(),
    language,
  }),
]);

/** Why an answer is right or wrong, in the words of the AI. `text` is null when it has nothing to say. */
export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const body = parsed.data;

  if (body.source === "study") {
    return NextResponse.json({ text: await explainStudyAnswer(userId, body, body.language) });
  }
  const facts = await (body.source === "quiz" ? getQuestionFacts : getPracticeFacts)(body.id);
  if (!facts) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ text: await explainQuestion(userId, body.id, facts, body.answer, body.language) });
}
