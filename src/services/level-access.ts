import { auth } from "@/auth";
import { LEVEL_META, READY_LEVELS } from "@/lib/curriculum";
import { prisma } from "@/lib/prisma";

/** The next level opens at this progress, or when the previous level's final test is passed. */
export const LEVEL_UNLOCK_PERCENT = 60;

export type LevelAccess = { open: boolean; percent: number; previous: string | null; ready: boolean };

export async function getLevelAccess(): Promise<Record<string, LevelAccess>> {
  const session = await auth().catch(() => null);
  const userId = session?.user?.id;
  const rows = userId
    ? await prisma.levelProgress
        .findMany({ where: { userId }, include: { level: { select: { slug: true } } } })
        .catch(() => [])
    : [];
  const bySlug = new Map(rows.map((row) => [row.level.slug, row]));

  const access: Record<string, LevelAccess> = {};
  LEVEL_META.forEach((level, index) => {
    const previous = LEVEL_META[index - 1];
    const before = previous ? bySlug.get(previous.slug) : undefined;
    const percent = bySlug.get(level.slug)?.percent ?? 0;
    access[level.slug] = {
      percent,
      ready: READY_LEVELS.includes(level.slug),
      previous: previous?.code ?? null,
      open:
        !previous ||
        Boolean(session?.user?.isAdmin) ||
        percent > 0 || // already started: never take it away
        (before?.percent ?? 0) >= LEVEL_UNLOCK_PERCENT ||
        Boolean(before?.finalPassed),
    };
  });
  return access;
}
