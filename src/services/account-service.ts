import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword } from "@/lib/password";

/**
 * Email + password accounts. The user row is created only after the emailed code
 * is confirmed, so nobody can reserve someone else's address.
 *
 * Counters live in the existing VerificationToken table, so no migration is needed:
 *   code:<email>   token = <hash>.<attempts>.<sends>.<windowStart>.<sentAt>
 *   login:<email>  one row per recent failed sign-in
 */

const CODE_TTL = 10 * 60_000;
const RESEND_AFTER = 60_000;
const DAY = 24 * 60 * 60_000;
const MAX_ATTEMPTS = 5;
const MAX_SENDS_PER_DAY = 10;
const LOGIN_WINDOW = 15 * 60_000;
const MAX_LOGIN_FAILURES = 10;
const SESSION_TTL = 30 * DAY;

export type AccountError = "wait" | "too_many" | "bad_code" | "bad_login";
type Result<T> = ({ ok: true } & T) | { ok: false; error: AccountError };

function hashCode(email: string, code: string) {
  return createHmac("sha256", process.env.AUTH_SECRET ?? "")
    .update(`${email}:${code}`)
    .digest("hex");
}

function findRow(identifier: string) {
  return prisma.verificationToken.findFirst({ where: { identifier } });
}

/** Creates a code. The caller emails it. */
export async function issueCode(email: string): Promise<Result<{ code: string }>> {
  const identifier = `code:${email}`;
  const now = Date.now();
  const row = await findRow(identifier);
  let sends = 0;
  let windowStart = now;

  if (row) {
    const [, , s, w, sentAt] = row.token.split(".");
    if (now - Number(sentAt) < RESEND_AFTER) return { ok: false, error: "wait" };
    if (now - Number(w) < DAY) {
      sends = Number(s);
      windowStart = Number(w);
    }
    if (sends >= MAX_SENDS_PER_DAY) return { ok: false, error: "too_many" };
  }

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const token = `${hashCode(email, code)}.0.${sends + 1}.${windowStart}.${now}`;
  const expires = new Date(now + CODE_TTL);

  if (row) {
    // Matching the old token makes two simultaneous requests resolve to one winner.
    const { count } = await prisma.verificationToken.updateMany({
      where: { identifier, token: row.token },
      data: { token, expires },
    });
    if (count !== 1) return { ok: false, error: "wait" };
  } else {
    await prisma.verificationToken.create({ data: { identifier, token, expires } });
  }
  return { ok: true, code };
}

/** Uses up one attempt before comparing, so parallel guesses cannot skip the limit. */
async function consumeCode(email: string, code: string): Promise<Result<object>> {
  const identifier = `code:${email}`;
  const row = await findRow(identifier);
  if (!row || row.expires.getTime() < Date.now()) return { ok: false, error: "bad_code" };

  const [hash, attempts, ...rest] = row.token.split(".");
  if (Number(attempts) >= MAX_ATTEMPTS) return { ok: false, error: "too_many" };

  const next = [hash, Number(attempts) + 1, ...rest].join(".");
  const { count } = await prisma.verificationToken.updateMany({
    where: { identifier, token: row.token },
    data: { token: next },
  });
  if (count !== 1) return { ok: false, error: "bad_code" };

  if (!timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(hashCode(email, code), "hex"))) {
    return { ok: false, error: "bad_code" };
  }
  // Expire instead of deleting: the daily send counter has to survive.
  const used = await prisma.verificationToken.updateMany({
    where: { identifier, token: next, expires: { gt: new Date() } },
    data: { expires: new Date(0) },
  });
  return used.count === 1 ? { ok: true } : { ok: false, error: "bad_code" };
}

export async function accountExists(email: string) {
  return Boolean(await prisma.user.findUnique({ where: { email }, select: { id: true } }));
}

/** Confirms the code, then creates the account or replaces its password. */
export async function setPasswordWithCode(args: {
  email: string;
  code: string;
  password: string;
  name?: string;
  language: string;
  create: boolean;
}): Promise<Result<{ userId: string }>> {
  const checked = await consumeCode(args.email, args.code);
  if (!checked.ok) return checked;

  const passwordHash = await hashPassword(args.password);
  const existing = await prisma.user.findUnique({ where: { email: args.email } });

  if (existing) {
    await prisma.$transaction([
      prisma.user.update({
        where: { id: existing.id },
        data: { passwordHash, emailVerified: existing.emailVerified ?? new Date() },
      }),
      // A changed password signs every other device out.
      prisma.session.deleteMany({ where: { userId: existing.id } }),
      prisma.verificationToken.deleteMany({ where: { identifier: `login:${args.email}` } }),
    ]);
    return { ok: true, userId: existing.id };
  }

  if (!args.create) return { ok: false, error: "bad_code" };

  const base = args.email.split("@")[0].replace(/[^a-z0-9_]+/g, "_").slice(0, 24) || "user";
  const user = await prisma.user.create({
    data: {
      email: args.email,
      emailVerified: new Date(),
      name: args.name || null,
      username: `${base}_${randomBytes(3).toString("hex")}`,
      passwordHash,
      settings: { create: { language: args.language, theme: "system" } },
    },
  });
  return { ok: true, userId: user.id };
}

export async function loginWithPassword(
  email: string,
  password: string,
): Promise<Result<{ userId: string }>> {
  const identifier = `login:${email}`;
  const now = new Date();
  await prisma.verificationToken.deleteMany({ where: { identifier, expires: { lt: now } } });
  // One row per failure, counted before the password is checked.
  const attempt = `${randomBytes(16).toString("hex")}`;
  await prisma.verificationToken.create({
    data: { identifier, token: attempt, expires: new Date(now.getTime() + LOGIN_WINDOW) },
  });
  if ((await prisma.verificationToken.count({ where: { identifier } })) > MAX_LOGIN_FAILURES) {
    await prisma.verificationToken.deleteMany({ where: { identifier, token: attempt } });
    return { ok: false, error: "too_many" };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!(await verifyPassword(password, user?.passwordHash)) || !user) {
    return { ok: false, error: "bad_login" };
  }
  await prisma.verificationToken.deleteMany({ where: { identifier } });
  return { ok: true, userId: user.id };
}

/** Same kind of row that Auth.js creates for Google, so auth() accepts it. */
export async function createSession(userId: string) {
  const sessionToken = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + SESSION_TTL);
  await prisma.session.create({ data: { sessionToken, userId, expires } });
  return { sessionToken, expires };
}
