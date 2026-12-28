import { randomInt } from "node:crypto";
import { z } from "zod";
import { COURSES, lessonsOf } from "@/data/study";
import { isRude } from "@/lib/league";
import { prisma } from "@/lib/prisma";
import { countDone, getStudyDone } from "@/services/study-service";

/**
 * Certificates for finished courses and passed level tests. A row of UserActivity:
 * id certificate_<code>, title is the subject ("html" or "english-a1").
 */
const TYPE = "certificate";
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

/** A name and a surname, at least two letters each. */
export const fullNameSchema = z
  .string()
  .trim()
  .max(60)
  .transform((name) => name.replace(/\s+/g, " "))
  .refine((name) => /^[\p{L} .‘’ʻʼ`'-]+$/u.test(name))
  .refine((name) => name.split(" ").filter((word) => (word.match(/\p{L}/gu) ?? []).length >= 2).length >= 2)
  .refine((name) => !isRude(name));

export type Certificate = { code: string; subject: string; name: string; lessons: number; date: string };
export type Goal = {
  subject: string;
  /** Lessons, or 0 and 1 for a level test */
  done: number;
  total: number;
  certificate: Certificate | null;
};

type Row = { id: string; title: string; meta: unknown; createdAt: Date };
function read(row: Row): Certificate | null {
  const meta = row.meta as { name?: unknown; lessons?: unknown } | null;
  if (typeof meta?.name !== "string") return null;
  return {
    code: row.id.slice(TYPE.length + 1),
    subject: row.title,
    name: meta.name,
    lessons: typeof meta.lessons === "number" ? meta.lessons : 0,
    date: row.createdAt.toISOString(),
  };
}

export async function getGoals(userId: string): Promise<Goal[]> {
  const [done, levels, rows] = await Promise.all([
    getStudyDone(userId),
    prisma.levelProgress.findMany({
      where: { userId, finalPassed: true },
      select: { level: { select: { code: true } } },
    }),
    prisma.userActivity.findMany({ where: { userId, type: TYPE } }),
  ]);
  const certificates = new Map(rows.map((row) => [row.title, read(row)]));
  const passed = new Set<string>(levels.map((item) => item.level.code));
  return [
    ...COURSES.map((course) => ({
      subject: course.slug,
      done: countDone(course, done),
      total: lessonsOf(course).length,
    })),
    ...LEVELS.map((level) => ({ subject: `english-${level.toLowerCase()}`, done: passed.has(level) ? 1 : 0, total: 1 })),
  ].map((goal) => ({ ...goal, certificate: certificates.get(goal.subject) ?? null }));
}

/** Gives a certificate, or corrects the name on the one that was given before. Null when the course is not finished. */
export async function issueCertificate(userId: string, subject: string, name: string) {
  const goal = (await getGoals(userId)).find((item) => item.subject === subject);
  if (!goal) return null;
  if (goal.certificate) {
    const { code, lessons } = goal.certificate;
    await prisma.userActivity.update({ where: { id: `${TYPE}_${code}` }, data: { meta: { name, lessons } } });
    return code;
  }
  if (goal.done < goal.total) return null;
  const code = Array.from({ length: 10 }, () => LETTERS[randomInt(LETTERS.length)]).join("");
  await prisma.userActivity.create({
    data: {
      id: `${TYPE}_${code}`,
      userId,
      type: TYPE,
      title: subject,
      meta: { name, lessons: goal.total },
    },
  });
  return code;
}

export async function findCertificate(code: string) {
  if (!/^[A-HJ-NP-Z2-9]{10}$/.test(code)) return null;
  const row = await prisma.userActivity.findUnique({ where: { id: `${TYPE}_${code}` } });
  const certificate = row && read(row);
  return certificate ? { ...certificate, userId: row.userId } : null;
}
