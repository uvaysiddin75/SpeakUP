import { ArrowLeft } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { WritingStudio } from "@/components/writing/writing-studio";
import { findLesson } from "@/data/grammar";
import { findWritingTask } from "@/data/writing";
import { Link, redirect } from "@/i18n/navigation";
import { translateUi } from "@/i18n/ui";
import { getLevelAccess } from "@/services/level-access";
import { getSavedWriting, resolveTask } from "@/services/writing-service";

export default async function WritingTaskPage({
  params,
}: {
  params: Promise<{ locale: string; type: string; slug: string }>;
}) {
  const { locale, type, slug } = await params;
  setRequestLocale(locale);
  const u = (text: string) => translateUi(locale, text);
  const language = locale === "ru" || locale === "uz" ? locale : "en";
  const base = resolveTask(slug);
  const own = findWritingTask(slug);
  const lesson = own ? undefined : findLesson(slug)?.lesson;
  if (!base || type !== (own?.type ?? "sentences")) notFound();
  if (!(await getLevelAccess())[base.level]?.open) {
    redirect({ href: `/writing/${type}`, locale });
  }

  const session = await auth();
  const work = session?.user?.id ? (await getSavedWriting(session.user.id))[slug] : undefined;
  const task = own?.task ?? lesson!.extra.task;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href={`/writing/${type}?level=${base.level}`}
        className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {u("All tasks")}
      </Link>
      <header className="space-y-3">
        <h1 className="font-display">{own ? own.title[language] : base.title}</h1>
        <p className="text-lg">{task[language]}</p>
        {language === "en" ? null : <p className="text-muted-foreground" lang="en">{task.en}</p>}
      </header>
      {own ? (
        <ol className="grid gap-2 sm:grid-cols-3">
          {own.plan.map((step, index) => (
            <li key={step.en} className="flex gap-3 rounded-lg bg-muted p-3 text-sm">
              <span className="font-loud font-bold text-secondary">{index + 1}</span>
              {step[language]}
            </li>
          ))}
        </ol>
      ) : null}
      <WritingStudio
        slug={slug}
        model={own?.model ?? lesson!.extra.model}
        minWords={base.minWords}
        initialText={work?.text}
        initialFeedback={work?.feedback}
        phrases={own?.phrases}
      />
    </div>
  );
}
