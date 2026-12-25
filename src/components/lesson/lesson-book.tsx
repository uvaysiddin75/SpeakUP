"use client";

import { useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, Volume2 } from "lucide-react";
import { WritingBox } from "@/components/lesson/writing-box";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type BookQuestion = { question: string; options: string[]; answer: string };

export type LessonBookProps = {
  slug: string;
  title: string;
  goal: string;
  rules: string[];
  examples: { en: string; note: string }[];
  text: string;
  questions: BookQuestion[];
  listening: BookQuestion[];
  check: BookQuestion[];
  task: string;
  model: string;
  savedText?: string;
};

function speak(text: string, rate = 0.85) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

function Quiz({ items, audio = false }: { items: BookQuestion[]; audio?: boolean }) {
  const t = useTranslations("book");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  return (
    <ol className="space-y-6">
      {items.map((item, index) => {
        const chosen = answers[index];
        return (
          <li key={item.question} className="space-y-2">
            {audio ? (
              <Button variant="outline" onClick={() => speak(item.question, 0.75)}>
                <Volume2 className="h-4 w-4" aria-hidden />
                {t("listen", { n: index + 1 })}
              </Button>
            ) : (
              <p className="text-lg font-medium">{item.question}</p>
            )}
            <div className="grid gap-2">
              {item.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={chosen === option}
                  onClick={() => setAnswers((previous) => ({ ...previous, [index]: option }))}
                  className={cn(
                    "min-h-11 rounded-xl border border-border px-4 py-2 text-left transition-colors hover:bg-muted",
                    chosen === option &&
                      (option === item.answer
                        ? "border-success bg-success/15"
                        : "border-danger bg-danger/10"),
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            {chosen ? (
              <p
                role="status"
                className={cn(
                  "text-sm font-semibold",
                  chosen === item.answer ? "text-success" : "text-danger",
                )}
              >
                {chosen === item.answer ? t("right") : t("tryAgain")}
              </p>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

export function LessonBook(props: LessonBookProps) {
  const t = useTranslations("book");
  const [page, setPage] = useState(0);
  const top = useRef<HTMLDivElement>(null);

  const pages: { heading: string; body: ReactNode }[] = [
    {
      heading: t("goal"),
      body: (
        <>
          <p className="font-display text-4xl font-bold leading-tight">{props.title}</p>
          <p className="text-xl">{props.goal}</p>
        </>
      ),
    },
    ...props.rules.map((rule) => ({
      heading: t("rule"),
      body: <p className="whitespace-pre-line text-xl leading-relaxed">{rule}</p>,
    })),
    {
      heading: t("examples"),
      body: (
        <ul className="space-y-3">
          {props.examples.map((example) => (
            <li key={example.en} className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                aria-label={`${t("play")}: ${example.en}`}
                onClick={() => speak(example.en)}
              >
                <Volume2 className="h-4 w-4" aria-hidden />
              </Button>
              <div>
                <p className="text-lg font-semibold">{example.en}</p>
                {example.note ? <p className="text-muted-foreground">{example.note}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      ),
    },
    { heading: t("check"), body: <Quiz key="check" items={props.check} /> },
    {
      heading: t("listening"),
      body: (
        <>
          <p className="text-muted-foreground">{t("listeningHint")}</p>
          <Quiz key="listening" items={props.listening} audio />
        </>
      ),
    },
    {
      heading: t("reading"),
      body: (
        <>
          <p className="whitespace-pre-line text-xl leading-relaxed" lang="en">
            {props.text}
          </p>
          <Button variant="outline" onClick={() => speak(props.text)}>
            <Volume2 className="h-4 w-4" aria-hidden />
            {t("play")}
          </Button>
        </>
      ),
    },
    { heading: t("questions"), body: <Quiz key="questions" items={props.questions} /> },
    {
      heading: t("writing"),
      body: (
        <>
          <p className="text-lg">{props.task}</p>
          <WritingBox slug={props.slug} model={props.model} initialText={props.savedText} />
        </>
      ),
    },
  ];

  function go(next: number) {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setPage(next);
    top.current?.scrollIntoView({ block: "start" });
  }

  const current = pages[page];
  return (
    <section
      ref={top}
      aria-label={props.title}
      className="scroll-mt-20 overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow)]"
    >
      <div className="h-1.5 bg-muted">
        <div
          className="h-full bg-primary transition-[width]"
          style={{ width: `${((page + 1) / pages.length) * 100}%` }}
        />
      </div>
      <div className="min-h-[26rem] space-y-5 p-6 md:p-10" aria-live="polite">
        <h2 className="text-sm font-semibold text-primary">{current.heading}</h2>
        {current.body}
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-border p-3 sm:p-4">
        <Button variant="outline" disabled={page === 0} onClick={() => go(page - 1)}>
          <ChevronLeft className="h-4 w-4" aria-hidden />
          {t("back")}
        </Button>
        <span className="text-center text-sm text-muted-foreground">
          {t("page", { page: page + 1, total: pages.length })}
        </span>
        <Button disabled={page === pages.length - 1} onClick={() => go(page + 1)}>
          {t("next")}
          <ChevronRight className="h-4 w-4" aria-hidden />
        </Button>
      </div>
    </section>
  );
}
