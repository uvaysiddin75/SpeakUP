import { NextResponse } from "next/server";
import { z } from "zod";
import { isAiConfigured } from "@/lib/ai";
import { explainFromLesson, getQuestionFacts } from "@/services/lesson-explanation";
import { isAnswerCorrect } from "@/services/quiz-service";

const bodySchema = z.object({
  questionId: z.string().min(1),
  userAnswer: z.unknown(),
  language: z.enum(["en", "ru", "uz"]).default("en"),
});

export async function POST(request: Request) {
  const json = await request.json();
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { questionId, userAnswer, language } = parsed.data;
  const facts = await getQuestionFacts(questionId);
  if (!facts) {
    return NextResponse.json({ error: "Question not found" }, { status: 404 });
  }

  const isCorrect = isAnswerCorrect(facts.right, userAnswer);
  return NextResponse.json({
    isCorrect,
    correctAnswer: facts.right,
    explanation: explainFromLesson(facts, typeof userAnswer === "string" ? userAnswer : "", isCorrect, language),
    ai: isAiConfigured(),
  });
}
