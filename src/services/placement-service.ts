import type { CefrCode } from "@prisma/client";
import { PLACEMENT, PLACEMENT_LEVELS, QUESTIONS_PER_LEVEL, RIGHT_TO_PASS } from "@/data/placement";
import { prisma } from "@/lib/prisma";
import { shuffled } from "@/lib/shuffled";
import { getPlacedLevel, PLACEMENT_TYPE } from "@/services/placed-level";
import { recordMeaningfulActivity } from "@/services/progress-service";

export type PlacementQuestion = { text: string | null; question: string; options: string[] };
export type PlacementStep =
  | { done: false; level: string; questions: PlacementQuestion[] }
  | { done: true; level: string; right: number; asked: number };

/** The questions depend only on the seed, so the server can grade without storing the test. */
function pick(level: string, seed: string) {
  return shuffled(PLACEMENT[level]!, seed + level)
    .slice(0, QUESTIONS_PER_LEVEL)
    .map(([full, right, ...wrong], index) => {
      const [text, question] = full.includes("¶") ? full.split("¶") : [null, full];
      return { text: text ?? null, question: question!, right, options: shuffled([right, ...wrong], `${seed}${level}${index}`) };
    });
}

/** `answers[i]` belongs to the i-th level: chosen option numbers, or null for "I don't know". */
export function gradePlacement(seed: string, answers: (number | null)[][]): PlacementStep {
  let total = 0;
  for (const [index, level] of PLACEMENT_LEVELS.entries()) {
    const questions = pick(level, seed);
    const given = answers[index];
    if (!given) {
      return {
        done: false,
        level,
        questions: questions.map(({ text, question, options }) => ({ text, question, options })),
      };
    }
    const right = questions.filter((item, i) => given[i] != null && item.options[given[i]] === item.right).length;
    total += right;
    if (right < RIGHT_TO_PASS || index === PLACEMENT_LEVELS.length - 1) {
      return { done: true, level, right: total, asked: (index + 1) * QUESTIONS_PER_LEVEL };
    }
  }
  throw new Error("unreachable");
}

export async function savePlacement(userId: string, result: Extract<PlacementStep, { done: true }>) {
  await recordMeaningfulActivity(userId, {
    type: PLACEMENT_TYPE,
    title: `Placement test — ${result.level.toUpperCase()}`,
    description: `${result.right}/${result.asked}`,
    meta: { level: result.level },
  });
  const best = (await getPlacedLevel(userId)) ?? result.level;
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { currentLevel: true } });
  if (user && best.toUpperCase() > user.currentLevel) {
    await prisma.user.update({ where: { id: userId }, data: { currentLevel: best.toUpperCase() as CefrCode } });
  }
}
