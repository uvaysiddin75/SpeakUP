import { createHmac, timingSafeEqual } from "node:crypto";
import type { Locale } from "@/i18n/routing";
import { sendLetters, type Letter } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";
import { siteUrl } from "@/lib/site-url";

/**
 * Evening letters for learners who have asked for them and have not studied today.
 * The choice is kept in UserActivity, id reminders_<user>. The last evening's result is in VerificationToken.
 */
const TYPE = "reminders";
const LONG_AGO = new Date("2000-01-01T00:00:00Z");
const DAY = 86_400_000;
/** Gmail allows about 500 letters a day, and codes for sign-up need most of them. */
const MAX_LETTERS = 60;
/** Nobody gets letters for ever after they have left. */
const QUIET_AFTER_DAYS = 10;

type Choice = {
  on: boolean;
  language: Locale;
  /** When the letters were switched on, ISO */
  since: string;
  /** Day of the last letter, YYYY-MM-DD */
  last: string;
  /** Day of the last "switched on" letter */
  hello: string;
};

const rowId = (userId: string) => `${TYPE}_${userId}`;
/** The day of the streak changes at midnight UTC, five in the morning in Tashkent. */
const today = () => new Date().toISOString().slice(0, 10);

const key = (userId: string) =>
  createHmac("sha256", process.env.AUTH_SECRET ?? "")
    .update(`reminders:${userId}`)
    .digest("hex")
    .slice(0, 32);
const stopUrl = (userId: string, language: Locale) =>
  `${siteUrl()}/api/reminders/stop?${new URLSearchParams({ u: userId, k: key(userId), l: language })}`;

export function isStopKey(userId: string, given: string) {
  const right = Buffer.from(key(userId));
  const other = Buffer.from(given);
  return right.length === other.length && timingSafeEqual(right, other);
}

async function read(userId: string) {
  const row = await prisma.userActivity.findUnique({ where: { id: rowId(userId) }, select: { meta: true } });
  return (row?.meta ?? null) as Partial<Choice> | null;
}

export const getReminders = async (userId: string) => (await read(userId))?.on === true;

export async function stopReminders(userId: string) {
  const choice = await read(userId);
  if (choice?.on)
    await prisma.userActivity.update({ where: { id: rowId(userId) }, data: { meta: { ...choice, on: false } } });
}

const footer: Record<Locale, (url: string) => string> = {
  en: (url) => `\n\nYou asked for these letters in the SpeakUp settings. Switch them off: ${url}`,
  ru: (url) => `\n\nВы сами включили эти письма в настройках SpeakUp. Отключить: ${url}`,
  uz: (url) => `\n\nBu xatlarni SpeakUp sozlamalarida o‘zingiz yoqqansiz. O‘chirish: ${url}`,
};

const hello: Record<Locale, { subject: string; text: string }> = {
  en: {
    subject: "SpeakUp reminders are on",
    text: "Reminders are on. A letter comes after 7 pm, Tashkent time, and only on days when you have not studied yet.",
  },
  ru: {
    subject: "Напоминания SpeakUp включены",
    text: "Напоминания включены. Письмо придёт после 19:00 по Ташкенту и только в те дни, когда вы ещё не занимались.",
  },
  uz: {
    subject: "SpeakUp eslatmalari yoqildi",
    text: "Eslatmalar yoqildi. Xat Toshkent vaqti bilan 19:00 dan keyin, faqat hali shug‘ullanmagan kunlaringizda keladi.",
  },
};

/** "1 день, 2 дня, 5 дней" */
const ruDays = (count: number) =>
  `${count} ${{ one: "день", few: "дня" }[new Intl.PluralRules("ru").select(count) as "one" | "few"] ?? "дней"}`;

const evening: Record<Locale, (name: string, streak: number, url: string) => { subject: string; text: string }> = {
  en: (name, streak, url) => ({
    subject: streak > 1 ? `${streak} days in a row. Shall we continue?` : "Ten minutes of study for today",
    text: `Hello, ${name}!\n\n${streak > 1 ? `You have studied ${streak} days in a row. One lesson today keeps the row going.` : "You have not studied today yet. One short lesson takes about ten minutes."}\n\nOpen today's plan: ${url}`,
  }),
  ru: (name, streak, url) => ({
    subject: streak > 1 ? `Вы занимаетесь ${ruDays(streak)} подряд. Продолжим?` : "Десять минут учёбы на сегодня",
    text: `Здравствуйте, ${name}!\n\n${streak > 1 ? `Вы занимаетесь уже ${ruDays(streak)} подряд. Один урок сегодня, и серия продолжится.` : "Сегодня вы ещё не занимались. Один короткий урок занимает около десяти минут."}\n\nОткрыть план на сегодня: ${url}`,
  }),
  uz: (name, streak, url) => ({
    subject: streak > 1 ? `${streak} kun ketma-ket o‘qidingiz. Davom etamizmi?` : "Bugun uchun o‘n daqiqa dars",
    text: `Salom, ${name}!\n\n${streak > 1 ? `Siz ${streak} kun ketma-ket o‘qidingiz. Bugun bitta dars o‘tsangiz, seriya davom etadi.` : "Bugun hali shug‘ullanmadingiz. Bitta qisqa dars taxminan o‘n daqiqa oladi."}\n\nBugungi reja: ${url}`,
  }),
};

/** Switches the letters on and sends one to show that they arrive, at most once a day. */
export async function startReminders(userId: string, language: Locale) {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId }, select: { email: true } });
  const before = await read(userId);
  const first = before?.hello !== today();
  const meta: Choice = {
    on: true,
    language,
    since: new Date().toISOString(),
    last: before?.last ?? "",
    hello: today(),
  };
  await prisma.userActivity.upsert({
    where: { id: rowId(userId) },
    update: { meta },
    create: { id: rowId(userId), userId, type: TYPE, title: TYPE, meta, createdAt: LONG_AGO },
  });
  if (!first) return true;
  const url = stopUrl(userId, language);
  const { subject, text } = hello[language];
  const [sent] = await sendLetters(
    [{ to: user.email, subject, text: text + footer[language](url), stopUrl: url }],
    Date.now() + 20_000,
  );
  return Boolean(sent);
}

export type ReminderRun = { at: string; asked: number; sent: number; failed: number };

/** Called once an evening. Safe to call again: a person gets at most one letter a day. */
export async function sendReminders(): Promise<ReminderRun> {
  const day = today();
  const dayStart = new Date(`${day}T00:00:00Z`);
  const quiet = new Date(Date.now() - QUIET_AFTER_DAYS * DAY);
  const rows = await prisma.userActivity.findMany({
    where: { type: TYPE, meta: { path: ["on"], equals: true } },
    select: {
      id: true,
      userId: true,
      meta: true,
      user: { select: { email: true, name: true, streak: true, lastActiveAt: true } },
    },
  });
  const due = rows
    .map((row) => ({ ...row, choice: row.meta as unknown as Choice }))
    .filter(({ choice, user }) => {
      const active = user.lastActiveAt;
      if (choice.last === day || (active && active >= dayStart)) return false;
      return (active && active >= quiet) || new Date(choice.since) >= quiet;
    })
    // Those who have waited longest go first.
    .sort((a, b) => a.choice.last.localeCompare(b.choice.last))
    .slice(0, MAX_LETTERS);

  const letters: Letter[] = [];
  for (const { id, userId, user, choice } of due) {
    // Taken by one call only, even when two run at the same time.
    const taken = await prisma.$executeRaw`
      UPDATE "UserActivity" SET meta = jsonb_set(meta, '{last}', to_jsonb(${day}::text))
      WHERE id = ${id} AND meta->>'last' IS DISTINCT FROM ${day} AND meta->>'on' = 'true'`;
    if (!taken) continue;
    const { language } = choice;
    const yesterday = user.lastActiveAt && user.lastActiveAt.getTime() >= dayStart.getTime() - DAY;
    const url = stopUrl(userId, language);
    const { subject, text } = evening[language](
      user.name?.trim().split(/\s+/)[0] || "SpeakUp",
      yesterday ? user.streak : 0,
      `${siteUrl()}/${language}/today`,
    );
    letters.push({ to: user.email, subject, text: text + footer[language](url), stopUrl: url });
  }
  const results = letters.length ? await sendLetters(letters, Date.now() + 45_000) : [];
  const run = {
    at: new Date().toISOString(),
    asked: rows.length,
    sent: results.filter(Boolean).length,
    failed: results.filter((ok) => !ok).length,
  };
  await saveRun(run);
  return run;
}

/** The result is kept for the admin page. It has no owner, so it goes to the table that has no users. */
async function saveRun(run: ReminderRun) {
  await prisma.$transaction([
    prisma.verificationToken.deleteMany({ where: { identifier: "reminders:run" } }),
    prisma.verificationToken.create({
      data: {
        identifier: "reminders:run",
        token: `reminders:${JSON.stringify(run)}`,
        expires: new Date(Date.now() + 60 * DAY),
      },
    }),
  ]);
}

export async function getReminderInfo() {
  const [row, people] = await Promise.all([
    prisma.verificationToken.findFirst({ where: { identifier: "reminders:run" } }),
    prisma.userActivity.count({ where: { type: TYPE, meta: { path: ["on"], equals: true } } }),
  ]);
  const last = row ? (JSON.parse(row.token.slice("reminders:".length)) as ReminderRun) : null;
  return { people, last };
}
