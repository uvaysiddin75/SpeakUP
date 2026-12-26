import { prisma } from "@/lib/prisma";
import { LEVEL_META } from "@/lib/curriculum";

export const PLACEMENT_TYPE = "placement_test";

/** The best level the placement test has given this learner, or null. */
export async function getPlacedLevel(userId: string): Promise<string | null> {
  const rows = await prisma.userActivity.findMany({
    where: { userId, type: PLACEMENT_TYPE },
    select: { meta: true },
  });
  const levels = rows.map(({ meta }) =>
    meta && typeof meta === "object" && !Array.isArray(meta) ? meta.level : null,
  );
  return LEVEL_META.findLast((level) => levels.includes(level.slug))?.slug ?? null;
}
