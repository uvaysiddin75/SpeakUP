import { z } from "zod";

/** The weekly rating: what gives points, and how much of it counts in one day. */
export const POINTS: Record<string, { points: number; perDay: number }> = {
  study_completed: { points: 10, perDay: 15 },
  lesson_completed: { points: 10, perDay: 15 },
  test_passed: { points: 15, perDay: 8 },
  practice_completed: { points: 5, perDay: 10 },
  writing_checked: { points: 10, perDay: 3 },
  word_learned: { points: 1, perDay: 30 },
};

const DAY = 86_400_000;
/** Tashkent is five hours ahead of UTC all year. */
const OFFSET = 5 * 3_600_000;

/** The moment when the week began: Monday, midnight in Tashkent. `ago` 1 is the week before. */
export function weekStart(now = Date.now(), ago = 0) {
  const local = Math.floor((now + OFFSET) / DAY);
  // Day 0, 1 January 1970, was a Thursday.
  const monday = local - ((local + 3) % 7);
  return new Date((monday - ago * 7) * DAY - OFFSET);
}

/** Whole days left in this week, today included. */
export const daysLeft = (now = Date.now()) => Math.ceil((weekStart(now, -1).getTime() - now) / DAY);

const RUDE = /(бля|хуй|хуе|хуё|пизд|еба[тнл]|ёба|сука|суки|муда[кч]|гандон|пидор|пидар|шлюх|fuck|shit|bitch|cunt|nigg|whore|dick|porn|hitler|qoto[gq]|qo'?toq|jala[bp]|sikay|sikt|onangni|гитлер|жалаб|котак|qanjiq)/i;

export const isRude = (text: string) => RUDE.test(text.replace(/[\s_.‘’'-]/g, ""));

/** The name that others see. No links, numbers or rude words. */
export const nameSchema = z
  .string()
  .trim()
  .regex(/^[\p{L}\p{N}][\p{L}\p{N} ‘’'-]{1,19}$/u)
  .refine((name) => !/\d{5,}/.test(name.replace(/\D+/g, "")) && !isRude(name));

export const codeSchema = z.string().regex(/^[A-HJ-NP-Z2-9]{8}$/);

/** Kept on the device from the invitation until the friend has signed in. */
export const INVITE_COOKIE = "speakup_invite";
