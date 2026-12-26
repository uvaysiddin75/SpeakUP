/** The learners live in Uzbekistan. A fixed zone also keeps the server and browser text identical. */
const TIME_ZONE = "Asia/Tashkent";

/** Browsers have no Uzbek month names ("2026 M12 26"), so Uzbek dates are 26.12.2026. */
const dateFormat = (locale: string) =>
  locale === "uz" ? (["ru", "short"] as const) : ([locale, "medium"] as const);

export function formatDate(iso: string, locale: string) {
  const [language, dateStyle] = dateFormat(locale);
  return new Intl.DateTimeFormat(language, { dateStyle, timeZone: TIME_ZONE }).format(new Date(iso));
}

export function formatDateTime(iso: string, locale: string) {
  const [language, dateStyle] = dateFormat(locale);
  return new Intl.DateTimeFormat(language, {
    dateStyle,
    timeStyle: "short",
    timeZone: TIME_ZONE,
  }).format(new Date(iso));
}

/** `u` translates the units, see i18n/ui.ts. */
export function formatLearningTime(seconds: number, u: (text: string) => string) {
  const hours = Math.floor(seconds / 3600);
  const minutes = `${Math.floor((seconds % 3600) / 60)} ${u("min")}`;
  return hours > 0 ? `${hours} ${u("h")} ${minutes}` : minutes;
}
