import { useTranslations } from "next-intl";
import { ReadAloud } from "@/components/site/read-aloud";
import { Blocks } from "@/components/study/blocks";
import { rulePages } from "@/data/grammar/book";
import type { FullLesson } from "@/data/grammar/types";
import type { Chapter } from "@/data/library/books";
import { say } from "@/data/study";
import { Link } from "@/i18n/navigation";
import { shuffled } from "@/lib/shuffled";

type Language = "en" | "ru" | "uz";
type Of<K extends Chapter["kind"]> = Extract<Chapter, { kind: K }>;

/** What a chapter looks like on the page and on paper. */
export function ChapterBody({ chapter, locale }: { chapter: Chapter; locale: string }) {
  const language = locale as Language;
  switch (chapter.kind) {
    case "grammar":
      return <Grammar chapter={chapter} language={language} />;
    case "text":
      return <ReadingText chapter={chapter} language={language} />;
    case "words":
      return <Words chapter={chapter} language={language} />;
    case "writing":
      return <WritingTasks chapter={chapter} language={language} />;
    case "study":
      return <Study chapter={chapter} locale={locale} />;
  }
}

const translation = (language: Language, ru: string, uz: string) => (language === "ru" ? ru : language === "uz" ? uz : "");

function Heading({ children }: { children: React.ReactNode }) {
  return <h3 className="pt-3 font-display text-lg font-bold">{children}</h3>;
}

function Grammar({ chapter, language }: { chapter: Of<"grammar">; language: Language }) {
  const t = useTranslations("library");
  const lessons = chapter.unit.lessons;
  return (
    <div className="space-y-16">
      {lessons.map((lesson) => (
        <article key={lesson.slug} className="space-y-4 break-before-auto">
          <h2 className="font-display text-2xl font-bold">{lesson.title}</h2>
          <p className="text-lg text-muted-foreground">{lesson.goal[language]}</p>
          <Heading>{t("rule")}</Heading>
          {rulePages(lesson.rule[language]).map((page) => (
            <p key={page} className="whitespace-pre-line leading-relaxed">
              {page}
            </p>
          ))}
          <Forms rows={lesson.forms} />
          <Heading>{t("examples")}</Heading>
          <ul className="space-y-2">
            {lesson.examples.map(([en, ru, uz]) => (
              <li key={en}>
                <span className="font-medium">{en}</span>
                {language === "en" ? null : (
                  <span className="block text-muted-foreground">{translation(language, ru, uz)}</span>
                )}
              </li>
            ))}
          </ul>
          {lesson.mistakes.length ? (
            <>
              <Heading>{t("mistakes")}</Heading>
              <ul className="space-y-3">
                {lesson.mistakes.map(([wrong, right, ru, uz]) => (
                  <li key={wrong}>
                    <s className="text-danger">{wrong}</s>
                    <span className="block font-medium text-success">{right}</span>
                    {language === "en" ? null : (
                      <span className="block text-sm text-muted-foreground">{translation(language, ru, uz)}</span>
                    )}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <Exercises lesson={lesson} />
        </article>
      ))}
      <section className="rounded-2xl bg-muted p-6 print:break-before-page print:bg-transparent print:p-0">
        <h2 className="font-display text-xl font-bold">{t("answers")}</h2>
        <dl className="mt-4 space-y-3 text-sm">
          {lessons.map((lesson) => (
            <div key={lesson.slug}>
              <dt className="font-semibold">{lesson.title}</dt>
              <dd className="text-muted-foreground">
                {lesson.gaps.map(([, right], index) => `${index + 1}. ${right}`).join("   ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

function Forms({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows;
  if (!head) return null;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[26rem] border-collapse text-left text-sm">
        <thead>
          <tr>
            {head.map((cell, index) => (
              <th key={index} className="border-b-2 border-primary px-3 py-2 font-bold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="border-b border-border px-3 py-2 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Exercises({ lesson }: { lesson: FullLesson }) {
  const t = useTranslations("library");
  return (
    <>
      <Heading>{t("exercise")}</Heading>
      <ol className="list-decimal space-y-3 pl-6">
        {lesson.gaps.map(([sentence, right, ...wrong]) => (
          <li key={sentence} className="break-inside-avoid pl-1">
            {sentence.replace("___", "________")}
            <span className="block text-sm text-muted-foreground">{shuffled([right, ...wrong], sentence).join(" / ")}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

function ReadingText({ chapter, language }: { chapter: Of<"text">; language: Language }) {
  const t = useTranslations("library");
  const { text, words, questions } = chapter.text;
  return (
    <div className="space-y-6">
      <ReadAloudRow text={text} />
      <p className="whitespace-pre-line text-lg leading-loose" lang="en">
        {text}
      </p>
      <Heading>{t("dictionary")}</Heading>
      <dl className="grid gap-x-10 gap-y-2 sm:grid-cols-2">
        {words.map(([word, ru, uz]) => (
          <div key={word} className="flex justify-between gap-4 border-b border-border pb-2">
            <dt className="font-semibold">{word}</dt>
            <dd className="text-right text-muted-foreground">{language === "uz" ? uz : ru}</dd>
          </div>
        ))}
      </dl>
      <Heading>{t("questions")}</Heading>
      <ol className="list-decimal space-y-4 pl-6">
        {questions.map(([question, right, ...wrong]) => (
          <li key={question} className="break-inside-avoid pl-1">
            {question}
            <ul className="mt-1 text-muted-foreground">
              {shuffled([right, ...wrong], question).map((option) => (
                <li key={option}>○ {option}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <details className="rounded-2xl bg-muted p-5">
        <summary className="cursor-pointer font-semibold">{t("answers")}</summary>
        <ol className="mt-3 list-decimal space-y-1 pl-6">
          {questions.map(([question, right]) => (
            <li key={question}>{right}</li>
          ))}
        </ol>
      </details>
    </div>
  );
}

function ReadAloudRow({ text }: { text: string }) {
  const t = useTranslations("library");
  return (
    <div className="flex items-center gap-3 text-muted-foreground print:hidden">
      <ReadAloud text={text} />
      {t("listen")}
    </div>
  );
}

function Words({ chapter, language }: { chapter: Of<"words">; language: Language }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {chapter.topic.words.map((word) => (
        <li key={word.word} className="flex break-inside-avoid gap-4 py-4">
          <span className="print:hidden">
            <ReadAloud text={word.word} />
          </span>
          <div className="min-w-0">
            <p>
              <span className="text-lg font-bold">{word.word}</span>{" "}
              <span className="text-muted-foreground">{word.pronunciation}</span>
            </p>
            <p className="font-medium text-primary">
              {language === "ru"
                ? word.translationRu
                : language === "uz"
                  ? word.translationUz
                  : `${word.translationRu}, ${word.translationUz}`}
            </p>
            <p className="text-muted-foreground">{word.example}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function WritingTasks({ chapter, language }: { chapter: Of<"writing">; language: Language }) {
  const t = useTranslations("library");
  return (
    <ol className="space-y-12">
      {chapter.tasks.map((task, index) => (
        <li key={task.slug} className="space-y-3">
          <h2 className="font-display text-xl font-bold">
            {index + 1}. {task.title[language]}
          </h2>
          <p className="leading-relaxed">{task.task[language]}</p>
          <ul className="list-disc space-y-1 pl-6">
            {task.plan.map((step) => (
              <li key={step.en}>{step[language]}</li>
            ))}
          </ul>
          <p className="text-muted-foreground">{task.phrases.join("  /  ")}</p>
          <details className="rounded-2xl bg-muted p-5">
            <summary className="cursor-pointer font-semibold">{t("sample")}</summary>
            <p className="mt-3 whitespace-pre-line leading-relaxed" lang="en">
              {task.model}
            </p>
          </details>
          <Link href={`/writing/${task.type}/${task.slug}`} className="inline-block font-medium text-primary hover:underline print:hidden">
            {t("write")}
          </Link>
        </li>
      ))}
    </ol>
  );
}

function Study({ chapter, locale }: { chapter: Of<"study">; locale: string }) {
  const t = useTranslations("library");
  const { course, unit } = chapter;
  return (
    <div className="space-y-16">
      {unit.lessons.map((lesson) => (
        <article key={lesson.slug} className="space-y-5">
          <h2 className="font-display text-2xl font-bold">{say(locale, lesson.title)}</h2>
          <Blocks blocks={lesson.blocks} locale={locale} language={course.language} />
          <Link
            href={`/study/${course.slug}/${lesson.slug}`}
            className="inline-block font-medium text-primary hover:underline print:hidden"
          >
            {t("solve", { count: lesson.checks.length })}
          </Link>
        </article>
      ))}
    </div>
  );
}
