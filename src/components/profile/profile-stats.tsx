import { ArrowRight } from "lucide-react";
import { getLocale } from "next-intl/server";
import { T, pick } from "@/components/profile/texts";
import { SubjectMark } from "@/components/study/subject-mark";
import { COURSES, say } from "@/data/study";
import type { Text } from "@/data/study/types";
import { Link } from "@/i18n/navigation";
import { translateUi } from "@/i18n/ui";
import { formatDate, formatLearningTime } from "@/lib/format";
import type { StudyStats } from "@/services/profile-service";
import type { DashboardProgress } from "@/services/progress-service";

/** Sunday first, as Date.getUTCDay counts. */
const WEEKDAYS: Text[] = [
  ["Sun", "Вс", "Yak"],
  ["Mon", "Пн", "Du"],
  ["Tue", "Вт", "Se"],
  ["Wed", "Ср", "Chor"],
  ["Thu", "Чт", "Pay"],
  ["Fri", "Пт", "Ju"],
  ["Sat", "Сб", "Sha"],
];
const MONTHS: Text[] = [
  ["Jan", "янв", "yan"],
  ["Feb", "фев", "fev"],
  ["Mar", "мар", "mar"],
  ["Apr", "апр", "apr"],
  ["May", "май", "may"],
  ["Jun", "июн", "iyun"],
  ["Jul", "июл", "iyul"],
  ["Aug", "авг", "avg"],
  ["Sep", "сен", "sen"],
  ["Oct", "окт", "okt"],
  ["Nov", "ноя", "noy"],
  ["Dec", "дек", "dek"],
];
const HEAT = [0, 28, 50, 74, 100];
const heat = (count: number) => (count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 12 ? 3 : 4);
const heatStyle = (step: number) => ({
  background: `color-mix(in oklab, var(--primary) ${HEAT[step]}%, var(--muted))`,
});

const date = (day: string) => new Date(`${day}T12:00:00Z`);

/** 53 columns, a week in each, Monday on top. The last one holds today. */
function calendar(stats: StudyStats) {
  const today = date(stats.today);
  const monday = new Date(today);
  monday.setUTCDate(today.getUTCDate() - ((today.getUTCDay() + 6) % 7));
  return Array.from({ length: 53 }, (_, index) => {
    const days = Array.from({ length: 7 }, (_, weekday) => {
      const day = new Date(monday);
      day.setUTCDate(monday.getUTCDate() - (52 - index) * 7 + weekday);
      const key = day.toISOString().slice(0, 10);
      return day > today ? null : { key, count: stats.days[key] ?? 0 };
    });
    const first = date(days[0]!.key);
    return { days, month: first.getUTCDate() <= 7 ? first.getUTCMonth() : null };
  });
}

export async function ProfileStats({ data, stats }: { data: DashboardProgress; stats: StudyStats }) {
  const locale = await getLocale();
  const t = (key: keyof typeof T) => pick(locale, T[key]);
  const weeks = calendar(stats);
  const total = Object.values(stats.days).reduce((sum, count) => sum + count, 0);
  const longest = Math.max(10, ...stats.week.map((day) => day.minutes));
  const numbers = [
    [t("time"), formatLearningTime(data.learningTimeSec, (text) => translateUi(locale, text))],
    [t("words"), data.wordsLearned],
    [t("tests"), data.testsPassed],
    [t("score"), `${data.averageScore}%`],
    [t("best"), data.longestStreak],
    [t("lessons"), stats.courses.reduce((sum, course) => sum + course.done, 0)],
  ] as const;

  return (
    <div className="space-y-12">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
        {numbers.map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
            <dd className="font-display text-2xl font-bold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
        <section>
          <h2 className="font-display text-xl font-bold">{t("week")}</h2>
          <ol className="mt-5 flex h-44 items-end gap-2">
            {stats.week.map(({ day, minutes }, index) => (
              <li key={day} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5 text-xs text-muted-foreground">
                <span className="tabular-nums">
                  {minutes || ""}
                  <span className="sr-only">
                    {minutes || 0} {t("min")}
                  </span>
                </span>
                <span
                  className="profile-bar w-full max-w-9 rounded-md"
                  style={
                    {
                      height: `${Math.max(3, (minutes / longest) * 72)}%`,
                      background: minutes ? (index === 6 ? "var(--accent)" : "var(--primary)") : "var(--muted)",
                      "--bar": index,
                    } as React.CSSProperties
                  }
                />
                <span className={index === 6 ? "font-bold text-foreground" : undefined}>
                  {pick(locale, WEEKDAYS[date(day).getUTCDay()]!)}
                </span>
              </li>
            ))}
          </ol>
          {stats.week.every((day) => day.minutes === 0) ? (
            <p className="mt-3 text-sm text-muted-foreground">{t("weekEmpty")}</p>
          ) : null}
        </section>

        <section className="min-w-0">
          <h2 className="font-display text-xl font-bold">{t("year")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            <span className="font-semibold tabular-nums text-foreground">{total}</span> {t("yearSum")}
          </p>
          {/* Right-to-left keeps the newest weeks in view when the calendar is wider than the screen. */}
          <div dir="rtl" tabIndex={0} aria-label={`${t("year")}: ${total} ${t("yearSum")}`} role="img" className="mt-4 overflow-x-auto pb-2">
            <div dir="ltr" className="flex w-max gap-[3px]">
              {weeks.map((week) => (
                <div key={week.days[0]!.key} className="flex flex-col gap-[3px]">
                  <span className="h-4 w-[11px] whitespace-nowrap text-[11px] leading-4 text-muted-foreground">
                    {week.month === null ? "" : pick(locale, MONTHS[week.month]!)}
                  </span>
                  {week.days.map((day, index) =>
                    day ? (
                      <span
                        key={day.key}
                        title={`${formatDate(`${day.key}T12:00:00Z`, locale)}: ${day.count}`}
                        className="h-[11px] w-[11px] rounded-[3px]"
                        style={heatStyle(heat(day.count))}
                      />
                    ) : (
                      <span key={index} className="h-[11px] w-[11px]" />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground" aria-hidden>
            {t("less")}
            {HEAT.map((_, step) => (
              <span key={step} className="h-[11px] w-[11px] rounded-[3px]" style={heatStyle(step)} />
            ))}
            {t("more")}
          </p>
        </section>
      </div>

      <section>
        <h2 className="font-display text-xl font-bold">{t("subjects")}</h2>
        <ul className="mt-4 grid gap-x-12 md:grid-cols-2">
          {stats.courses.map(({ slug, done, total: lessons }) => {
            const course = COURSES.find((item) => item.slug === slug);
            const percent = Math.round((done / lessons) * 100);
            return (
              <li key={slug} data-subject={slug} className="border-b border-border">
                <Link
                  href={course ? `/study/${slug}` : data.continueHref}
                  className="group flex items-center gap-4 py-4"
                >
                  <SubjectMark subject={slug} className="h-11 w-11" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate font-semibold">{course ? say(locale, course.title) : t("english")}</span>
                      <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
                        {done}/{lessons}
                      </span>
                    </span>
                    <span className="mt-2 block h-2 overflow-hidden rounded-full bg-muted">
                      <span className="block h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
                    </span>
                  </span>
                  <span className="flex items-center gap-1 text-sm font-semibold text-primary">
                    <span className="hidden sm:inline">{t(done ? "go" : "start")}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
