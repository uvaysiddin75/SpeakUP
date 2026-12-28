import type { Prisma } from "@prisma/client";
import { emblemSchema, type Emblem } from "@/components/profile/emblem";
import { LESSON_COUNT } from "@/data/grammar";
import { COURSES, lessonsOf } from "@/data/study";
import {
  coverSchema,
  EMPTY_INFO,
  profileSchema,
  type Cover,
  type PhotoKind,
  type Profile,
  type ProfileInfo,
} from "@/lib/profile";
import { prisma } from "@/lib/prisma";
import { countDone, getStudyDone } from "@/services/study-service";

/**
 * Personal details and photos. They live in UserActivity rows with fixed ids, so no migration is needed.
 * The date is long ago: these rows are not something the learner did.
 */
const LONG_AGO = new Date("2000-01-01T00:00:00Z");
const rowId = (kind: string, userId: string) => `${kind}_${userId}`;

async function saveRow(userId: string, type: string, meta: Prisma.InputJsonObject) {
  const id = rowId(type, userId);
  await prisma.userActivity.upsert({
    where: { id },
    update: { meta },
    create: { id, userId, type, title: type, meta, createdAt: LONG_AGO },
  });
}

type Stored = ProfileInfo & { cover: Cover; coverVersion: number; emblem: Emblem | null };

/** The emblem that a person has made, from the meta of their "profile" row. */
export function readEmblem(meta: unknown): Emblem | null {
  const emblem = emblemSchema.safeParse((meta as { emblem?: unknown } | null)?.emblem);
  return emblem.success ? emblem.data : null;
}

/** The rating shows the emblem, never the photo. */
export async function saveEmblem(userId: string, emblem: Emblem) {
  await saveRow(userId, "profile", { ...(await readStored(userId)), emblem });
}

async function readStored(userId: string): Promise<Stored> {
  const row = await prisma.userActivity.findUnique({ where: { id: rowId("profile", userId) }, select: { meta: true } });
  const meta = (row?.meta ?? {}) as Record<string, unknown>;
  const info = profileSchema.omit({ name: true }).safeParse(meta);
  const cover = coverSchema.safeParse(meta.cover);
  return {
    ...(info.success ? info.data : EMPTY_INFO),
    cover: cover.success ? cover.data : "suzani",
    coverVersion: typeof meta.coverVersion === "number" ? meta.coverVersion : 0,
    emblem: readEmblem(meta),
  };
}

export async function getProfile(userId: string): Promise<Profile> {
  const [user, { coverVersion, cover, about, goal, city, phone, telegram }] = await Promise.all([
    prisma.user.findUniqueOrThrow({ where: { id: userId }, select: { name: true, image: true, createdAt: true } }),
    readStored(userId),
  ]);
  return {
    ...{ cover, about, goal, city, phone, telegram },
    name: user.name ?? "",
    image: user.image,
    since: user.createdAt.toISOString(),
    coverPhoto: coverVersion ? `/api/profile/photo?kind=cover&v=${coverVersion}` : null,
  };
}

export async function saveProfile(userId: string, { name, ...info }: ProfileInfo & { name: string }) {
  const stored = await readStored(userId);
  await saveRow(userId, "profile", { ...stored, ...info });
  await prisma.user.update({ where: { id: userId }, data: { name } });
}

export async function saveCover(userId: string, cover: Cover) {
  const stored = await readStored(userId);
  await saveRow(userId, "profile", { ...stored, cover: cover === "photo" && !stored.coverVersion ? "suzani" : cover });
}

const SIGNATURES: [type: string, matches: (bytes: Buffer) => boolean][] = [
  ["image/webp", (b) => b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP"],
  ["image/jpeg", (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff],
  ["image/png", (b) => b.toString("latin1", 1, 4) === "PNG" && b[0] === 0x89],
];

/** Looks at the first bytes: the name of a file and the browser's word prove nothing. */
export const pictureType = (bytes: Buffer) => SIGNATURES.find(([, matches]) => matches(bytes))?.[0] ?? null;

export async function savePhoto(userId: string, kind: PhotoKind, bytes: Buffer) {
  const version = Date.now();
  await saveRow(userId, `photo_${kind}`, { data: bytes.toString("base64") });
  if (kind === "avatar") {
    await prisma.user.update({
      where: { id: userId },
      data: { image: `/api/profile/photo?kind=avatar&v=${version}` },
    });
  } else {
    await saveRow(userId, "profile", { ...(await readStored(userId)), cover: "photo", coverVersion: version });
  }
}

export async function removePhoto(userId: string, kind: PhotoKind) {
  await prisma.userActivity.deleteMany({ where: { id: rowId(`photo_${kind}`, userId), userId } });
  if (kind === "avatar") {
    // The picture from Google or GitHub, if there was one, is kept in avatarUrl.
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { avatarUrl: true } });
    await prisma.user.update({ where: { id: userId }, data: { image: user?.avatarUrl ?? null } });
  } else {
    await saveRow(userId, "profile", { ...(await readStored(userId)), cover: "suzani", coverVersion: 0 });
  }
}

export async function readPhoto(userId: string, kind: PhotoKind) {
  const row = await prisma.userActivity.findUnique({
    where: { id: rowId(`photo_${kind}`, userId) },
    select: { meta: true },
  });
  const data = (row?.meta as { data?: unknown } | null)?.data;
  return typeof data === "string" ? Buffer.from(data, "base64") : null;
}

export type StudyStats = {
  /** Finished things per day, YYYY-MM-DD in Tashkent */
  days: Record<string, number>;
  /** Minutes for each of the last seven days, today is last */
  week: { day: string; minutes: number }[];
  courses: { slug: string; done: number; total: number }[];
  today: string;
};

const dayIn = (date: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tashkent" }).format(date);

export async function getStudyStats(userId: string): Promise<StudyStats> {
  const [activity, sessions, study, english] = await Promise.all([
    prisma.$queryRaw<{ day: string; count: number }[]>`
      SELECT to_char("createdAt" AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Tashkent', 'YYYY-MM-DD') AS day, count(*)::int AS count
      FROM "UserActivity"
      WHERE "userId" = ${userId} AND "createdAt" > now() - interval '372 days'
      GROUP BY 1`,
    prisma.$queryRaw<{ day: string; seconds: number }[]>`
      SELECT to_char("startedAt" AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Tashkent', 'YYYY-MM-DD') AS day, sum("durationSec")::int AS seconds
      FROM "LearningSession"
      WHERE "userId" = ${userId} AND "startedAt" > now() - interval '8 days'
      GROUP BY 1`,
    getStudyDone(userId),
    prisma.subtopicProgress.count({ where: { userId, lessonDone: true } }),
  ]);
  const seconds = new Map(sessions.map((row) => [row.day, row.seconds]));
  const now = Date.now();
  return {
    today: dayIn(new Date(now)),
    days: Object.fromEntries(activity.map((row) => [row.day, row.count])),
    week: Array.from({ length: 7 }, (_, index) => {
      const day = dayIn(new Date(now - (6 - index) * 86_400_000));
      return { day, minutes: Math.round((seconds.get(day) ?? 0) / 60) };
    }),
    courses: [
      { slug: "english", done: Math.min(english, LESSON_COUNT), total: LESSON_COUNT },
      ...COURSES.map((course) => ({
        slug: course.slug,
        done: countDone(course, study),
        total: lessonsOf(course).length,
      })),
    ],
  };
}
