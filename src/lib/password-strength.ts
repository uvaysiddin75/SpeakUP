const COMMON = [
  "password", "qwerty", "qwertyui", "qwertyuiop", "asdfgh", "zxcvbn", "123456", "12345678", "123456789", "1234567890",
  "111111", "000000", "iloveyou", "admin", "welcome", "letmein", "monkey", "dragon", "football", "sunshine", "princess",
  "samsung", "google", "toshkent", "tashkent", "samarqand", "uzbekistan", "ozbekiston", "abc123", "1q2w3e4r", "1q2w3e",
];

/** Guesses per second of one strong computer against a badly stored password. */
const GUESSES_PER_SECOND = 1e10;

const UNITS = [
  ["years", 31_536_000],
  ["days", 86_400],
  ["hours", 3600],
  ["minutes", 60],
  ["seconds", 1],
] as const;

export type PasswordProblem = "common" | "short" | "digits" | "repeat" | "year";

/** A rough estimate for teaching, not a security check. */
export function passwordStrength(password: string) {
  const lower = password.toLowerCase();
  const problems: PasswordProblem[] = [];
  const common = COMMON.find((word) => lower.includes(word));
  if (common) problems.push("common");
  if (password.length < 12) problems.push("short");
  if (/^\d+$/.test(password)) problems.push("digits");
  if (/(.)\1{2,}/.test(password)) problems.push("repeat");
  if (/(19|20)\d\d/.test(password)) problems.push("year");

  let alphabet = 0;
  if (/[a-zа-яё]/.test(password)) alphabet += 26;
  if (/[A-ZА-ЯЁ]/.test(password)) alphabet += 26;
  if (/\d/.test(password)) alphabet += 10;
  if (/[^\p{L}\d]/u.test(password)) alphabet += 32;

  // A known word or a year counts as about one character: attackers try those first.
  let length = password.length;
  if (common) length -= common.length - 1;
  if (problems.includes("year")) length -= 3;
  if (problems.includes("repeat")) length -= 2;

  const seconds = alphabet ** Math.max(length, 0) / GUESSES_PER_SECOND / 2;
  const unit = UNITS.find(([, size]) => seconds >= size);
  const years = seconds / 31_536_000;
  const time = !unit
    ? { unit: "instant" as const, count: 0 }
    : years > 1_000_000
      ? { unit: "forever" as const, count: 0 }
      : { unit: unit[0], count: Math.round(seconds / unit[1]) };
  const level = seconds < 1 ? 0 : seconds < 86_400 ? 1 : years < 1 ? 2 : years < 1000 ? 3 : 4;
  return { level, problems, time };
}
