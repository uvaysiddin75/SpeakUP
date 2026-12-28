import { createHmac, randomInt } from "node:crypto";
import { Prisma } from "@prisma/client";
import { defaultEmblem, type Emblem } from "@/components/profile/emblem";
import { isRude, nameSchema, POINTS, weekStart } from "@/lib/league";
import { prisma } from "@/lib/prisma";
import { readEmblem } from "@/services/profile-service";

/**
 * The weekly rating and friends. Nobody is in the open rating until they press "Take part".
 * Rows of UserActivity with fixed ids, so no migration is needed:
 *   league_<user>        name for others, joined, hidden by the admin, invitation code
 *   invite_<code>        whose invitation it is
 *   friend_<user>_<friend>  one row for each side
 */
const LONG_AGO = new Date("2000-01-01T00:00:00Z");
const MAX_FRIENDS = 100;
const SHOWN = 50;
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

type Member = { name: string; joined: boolean; hidden: boolean; code: string };

export type RatingRow = {
  /** Opaque: says nothing about the account */
  id: string;
  place: number;
  name: string;
  emblem: Emblem;
  points: number;
  streak: number;
  me: boolean;
};
export type Rating = {
  member: Member;
  everyone: RatingRow[];
  friends: RatingRow[];
  /** The three best of the week before */
  winners: RatingRow[];
};

const publicId = (userId: string) =>
  createHmac("sha256", process.env.AUTH_SECRET ?? "").update(`league:${userId}`).digest("hex").slice(0, 16);

function readMember(meta: Prisma.JsonValue): Member | null {
  const value = meta as Partial<Member> | null;
  return value && typeof value.name === "string" && typeof value.code === "string"
    ? { name: value.name, code: value.code, joined: value.joined === true, hidden: value.hidden === true }
    : null;
}

const newCode = () => Array.from({ length: 8 }, () => LETTERS[randomInt(LETTERS.length)]).join("");

async function saveInvite(userId: string, code: string) {
  await prisma.userActivity.create({
    data: { id: `invite_${code}`, userId, type: "invite", title: "invite", createdAt: LONG_AGO },
  });
}

async function saveMember(userId: string, member: Member) {
  await prisma.userActivity.upsert({
    where: { id: `league_${userId}` },
    update: { meta: member },
    create: { id: `league_${userId}`, userId, type: "league", title: "league", meta: member, createdAt: LONG_AGO },
  });
}

/** Everyone gets a name and an invitation code, but stays out of the open rating. */
export async function getMember(userId: string): Promise<Member> {
  const row = await prisma.userActivity.findUnique({ where: { id: `league_${userId}` }, select: { meta: true } });
  const known = row && readMember(row.meta);
  if (known) return known;
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId }, select: { name: true } });
  const first = nameSchema.safeParse(user.name?.trim().split(/\s+/)[0] ?? "");
  const member = {
    name: first.success ? first.data : `SpeakUp ${randomInt(100, 1000)}`,
    joined: false,
    hidden: false,
    code: newCode(),
  };
  await saveInvite(userId, member.code);
  await saveMember(userId, member);
  return member;
}

export async function updateMember(userId: string, change: { name?: string; joined?: boolean }) {
  await saveMember(userId, { ...(await getMember(userId)), ...change });
}

async function friendIds(userId: string) {
  const rows = await prisma.userActivity.findMany({
    where: { userId, type: "friend" },
    select: { title: true },
    take: MAX_FRIENDS,
  });
  return rows.map((row) => row.title);
}

/** Who has sent this invitation. */
export async function findInviter(code: string) {
  const invite = await prisma.userActivity.findUnique({ where: { id: `invite_${code}` }, select: { userId: true } });
  if (!invite) return null;
  const [member, emblems] = await Promise.all([getMember(invite.userId), getEmblems([invite.userId])]);
  return { userId: invite.userId, name: member.name, emblem: emblems.get(invite.userId) ?? defaultEmblem(member.name) };
}

export async function acceptInvite(userId: string, code: string): Promise<"ok" | "gone" | "self" | "full"> {
  const inviter = await findInviter(code);
  if (!inviter) return "gone";
  if (inviter.userId === userId) return "self";
  const [mine, theirs] = await Promise.all([friendIds(userId), friendIds(inviter.userId)]);
  if (mine.includes(inviter.userId)) return "ok";
  if (mine.length >= MAX_FRIENDS || theirs.length >= MAX_FRIENDS) return "full";
  await getMember(userId);
  await prisma.userActivity.createMany({
    data: [
      [userId, inviter.userId],
      [inviter.userId, userId],
    ].map(([a, b]) => ({ id: `friend_${a}_${b}`, userId: a!, type: "friend", title: b!, createdAt: LONG_AGO })),
    skipDuplicates: true,
  });
  return "ok";
}

/** Ends the friendship for both and changes the invitation link, so the old one cannot bring the person back. */
export async function removeFriend(userId: string, id: string) {
  const friend = (await friendIds(userId)).find((item) => publicId(item) === id);
  if (!friend) return false;
  const member = await getMember(userId);
  const code = newCode();
  await prisma.userActivity.deleteMany({
    where: { id: { in: [`friend_${userId}_${friend}`, `friend_${friend}_${userId}`, `invite_${member.code}`] } },
  });
  await saveInvite(userId, code);
  await saveMember(userId, { ...member, code });
  return true;
}

/** For the admin: takes a person with a bad name out of the open rating. They cannot come back by themselves. */
export async function hideMember(id: string) {
  const rows = await prisma.userActivity.findMany({ where: { type: "league" }, select: { userId: true, meta: true } });
  const row = rows.find((item) => publicId(item.userId) === id);
  const member = row && readMember(row.meta);
  if (!member) return false;
  await saveMember(row.userId, { ...member, hidden: true });
  return true;
}

async function getEmblems(userIds: string[]) {
  const rows = await prisma.userActivity.findMany({
    where: { id: { in: userIds.map((id) => `profile_${id}`) } },
    select: { userId: true, meta: true },
  });
  return new Map(
    rows.flatMap((row) => {
      const emblem = readEmblem(row.meta);
      return emblem && !isRude(emblem.letters) ? [[row.userId, emblem] as const] : [];
    }),
  );
}

/** Points of each person between two moments. The same task counts once a day. */
async function countPoints(userIds: string[], from: Date, to: Date) {
  const points = new Map<string, number>();
  if (userIds.length === 0) return points;
  const rows = await prisma.$queryRaw<{ userId: string; type: string; count: number }[]>`
    SELECT "userId", type,
      count(DISTINCT title || coalesce(description, ''))::int AS count
    FROM "UserActivity"
    WHERE "createdAt" >= ${from} AND "createdAt" < ${to}
      AND type IN (${Prisma.join(Object.keys(POINTS))})
      AND "userId" IN (${Prisma.join(userIds)})
    GROUP BY "userId", type, date_trunc('day', "createdAt" + interval '5 hours')`;
  for (const { userId, type, count } of rows) {
    const rule = POINTS[type]!;
    points.set(userId, (points.get(userId) ?? 0) + Math.min(count, rule.perDay) * rule.points);
  }
  return points;
}

export async function getRating(userId: string): Promise<Rating> {
  const member = await getMember(userId);
  const [open, friends] = await Promise.all([
    prisma.userActivity.findMany({
      where: { type: "league", meta: { path: ["joined"], equals: true } },
      select: { userId: true, meta: true },
    }),
    friendIds(userId),
  ]);
  const members = new Map<string, Member>();
  const add = (rows: typeof open) =>
    rows.forEach((row) => {
      const value = readMember(row.meta);
      if (value) members.set(row.userId, value);
    });
  add(open);
  const openIds = [...members].filter(([, value]) => !value.hidden).map(([id]) => id);
  add(
    await prisma.userActivity.findMany({
      where: { id: { in: friends.map((id) => `league_${id}`) } },
      select: { userId: true, meta: true },
    }),
  );
  members.set(userId, member);

  const now = Date.now();
  const thisWeek = weekStart(now);
  const [points, before] = await Promise.all([
    countPoints([...members.keys()], thisWeek, new Date(now + 60_000)),
    countPoints(openIds, weekStart(now, 1), thisWeek),
  ]);

  type Place = { userId: string; points: number; place: number };
  const order = (ids: string[], from: Map<string, number>): Place[] => {
    const list = ids
      .filter((id) => members.has(id))
      .map((id) => ({ userId: id, points: from.get(id) ?? 0, place: 0 }))
      .sort((a, b) => b.points - a.points || members.get(a.userId)!.name.localeCompare(members.get(b.userId)!.name));
    // Equal points, equal place.
    list.forEach((row, index) => {
      const above = list[index - 1];
      row.place = above && above.points === row.points ? above.place : index + 1;
    });
    return list;
  };
  const all = order(openIds, points).filter((row) => row.points > 0 || row.userId === userId);
  const shown = [...all.slice(0, SHOWN), ...all.slice(SHOWN).filter((row) => row.userId === userId)];
  const near = order([...new Set([...friends, userId])], points);
  const best = order(openIds, before).filter((row) => row.points > 0).slice(0, 3);

  const ids = [...new Set([...shown, ...near, ...best].map((row) => row.userId))];
  const [emblems, users] = await Promise.all([
    getEmblems(ids),
    prisma.user.findMany({ where: { id: { in: ids } }, select: { id: true, streak: true, lastActiveAt: true } }),
  ]);
  const streaks = new Map(
    users.map((user) => [
      user.id,
      // The day of the streak changes at midnight UTC, as in recordMeaningfulActivity.
      user.lastActiveAt && Math.floor(now / 86_400_000) - Math.floor(user.lastActiveAt.getTime() / 86_400_000) <= 1
        ? user.streak
        : 0,
    ]),
  );
  const view = (row: Place): RatingRow => {
    const { name } = members.get(row.userId)!;
    return {
      id: publicId(row.userId),
      place: row.place,
      name,
      emblem: emblems.get(row.userId) ?? defaultEmblem(name),
      points: row.points,
      streak: streaks.get(row.userId) ?? 0,
      me: row.userId === userId,
    };
  };
  return { member, everyone: shown.map(view), friends: near.map(view), winners: best.map(view) };
}
