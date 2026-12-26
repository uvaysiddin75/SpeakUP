import { Lock } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { WritingTabs } from "@/components/writing/writing-tabs";
import { GRAMMAR } from "@/data/grammar";
import { WRITING_TASKS, WRITING_TYPES, type WritingType } from "@/data/writing";
import { Link } from "@/i18n/navigation";
import { translateUi } from "@/i18n/ui";
import { cn } from "@/lib/utils";
import { getLevelAccess, getOwnLevel, LEVEL_UNLOCK_PERCENT } from "@/services/level-access";
import { getSavedWriting, type SavedWriting } from "@/services/writing-service";

type Item = { slug: string; title: string; note: string };

export default async function WritingTypePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; type: string }>;
  searchParams: Promise<{ level?: string }>;
}) {
  const { locale, type: asked } = await params;
  setRequestLocale(locale);
  const type = WRITING_TYPES.find((item) => item === asked);
  if (!type) notFound();
  const u = (text: string) => translateUi(locale, text);
  const language = locale === "ru" || locale === "uz" ? locale : "en";
  const session = await auth();
  const [saved, access] = await Promise.all([
    session?.user?.id ? getSavedWriting(session.user.id) : ({} as Record<string, SavedWriting>),
    getLevelAccess(),
  ]);

  const itemsOf = (kind: WritingType, level: string): Item[] =>
    kind === "sentences"
      ? (GRAMMAR[level] ?? []).flatMap((unit) =>
          unit.lessons.map((lesson) => ({
            slug: lesson.slug,
            title: lesson.title,
            note: lesson.extra.task[language],
          })),
        )
      : WRITING_TASKS.filter((task) => task.type === kind && task.level === level).map((task) => ({
          slug: task.slug,
          title: task.title[language],
          note: task.task[language],
        }));

  const levels = Object.keys(GRAMMAR);
  const done = Object.fromEntries(
    WRITING_TYPES.map((kind) => {
      const all = levels.flatMap((level) => itemsOf(kind, level));
      return [kind, [all.filter((item) => item.slug in saved).length, all.length]];
    }),
  ) as Record<WritingType, [number, number]>;

  const own = await getOwnLevel(session?.user?.id, access);
  const open = [own, ...levels.filter((level) => level !== own && access[level]?.open)];
  const { level: wanted } = await searchParams;
  // Without a choice: the learner's level, then the first open one that still has something to write.
  const level =
    levels.find((item) => item === wanted) ??
    open.find((item) => itemsOf(type, item).some((task) => !(task.slug in saved))) ??
    open.at(-1) ??
    levels[0]!;
  const items = itemsOf(type, level);
  const isOpen = Boolean(access[level]?.open);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display">{u("Writing")}</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          {u("Choose a task, write your text, and the red pen will show your mistakes and how to fix them.")}
        </p>
      </header>
      <WritingTabs current={type} done={done} />
      <nav aria-label={u("Level")} className="flex flex-wrap gap-2">
        {levels.map((item) => {
          const tasks = itemsOf(type, item);
          return (
            <Link
              key={item}
              href={`/writing/${type}?level=${item}`}
              scroll={false}
              aria-current={item === level ? "true" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-xl border-2 px-4 text-sm font-bold transition-colors",
                item === level
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-primary",
              )}
            >
              {access[item]?.open ? null : <Lock className="h-3.5 w-3.5" aria-label={u("Locked")} />}
              {item.toUpperCase()}
              <span className="text-xs font-normal tabular-nums opacity-80">
                {tasks.filter((task) => task.slug in saved).length}/{tasks.length}
              </span>
            </Link>
          );
        })}
      </nav>
      {isOpen ? null : (
        <p className="flex items-center gap-2 rounded-lg bg-muted p-4 text-sm">
          <Lock className="h-4 w-4 shrink-0" aria-hidden />
          <span>
            {u("Opens when the previous level is at")} {LEVEL_UNLOCK_PERCENT}%
          </span>
        </p>
      )}
      <ul className="grid gap-3 md:grid-cols-2">
        {items.map((item) => {
          const work = saved[item.slug] as SavedWriting | undefined;
          const total = work?.feedback?.total;
          const text = (
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{item.title}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{item.note}</span>
            </span>
          );
          return (
            <li key={item.slug}>
              {isOpen ? (
                <Link
                  href={`/writing/${type}/${item.slug}`}
                  className="flex h-full items-start gap-4 rounded-lg border-2 border-border bg-card p-4 transition-colors hover:border-primary"
                >
                  {text}
                  {typeof total === "number" ? (
                    <span
                      className="grid h-12 w-12 shrink-0 -rotate-6 place-content-center rounded-full border-2 border-danger font-loud text-sm font-bold text-danger"
                      aria-label={`${u("Score")}: ${total}`}
                    >
                      {total}
                    </span>
                  ) : work ? (
                    <span className="shrink-0 text-sm font-medium text-success">{u("Written")}</span>
                  ) : null}
                </Link>
              ) : (
                <div className="flex h-full items-start gap-4 rounded-lg border-2 border-dashed border-border p-4">
                  {text}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
