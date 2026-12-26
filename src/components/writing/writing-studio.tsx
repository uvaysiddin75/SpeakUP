"use client";

import { useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Check, Lightbulb, PenLine, Pencil, Sparkles } from "lucide-react";
import { useUi } from "@/i18n/ui";
import { cn } from "@/lib/utils";
import { CRITERIA, markText, type Feedback } from "@/lib/writing-feedback";
import { Button } from "@/components/ui/button";

const CRITERIA_LABELS = {
  task: "Task",
  grammar: "Grammar",
  vocabulary: "Vocabulary",
  structure: "Structure",
} as const;

const ERRORS: Record<string, string> = {
  limit: "You have used all checks for today. Your text is saved, come back tomorrow.",
  unavailable: "The check isn't available right now. Your text is saved, try again in a minute.",
  locked: "This level is still closed.",
  unauthorized: "Sign in to have your text checked.",
};

export interface WritingStudioProps {
  slug: string;
  model: string;
  minWords: number;
  initialText?: string;
  initialFeedback?: Feedback | null;
  phrases?: string[];
}

/** Write on a lined page; the red pen marks the mistakes right in the text. */
export function WritingStudio({
  slug,
  model,
  minWords,
  initialText = "",
  initialFeedback = null,
  phrases = [],
}: WritingStudioProps) {
  const u = useUi();
  const language = useLocale();
  const area = useRef<HTMLTextAreaElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const [text, setText] = useState(initialText);
  const [state, setState] = useState<"writing" | "checking" | "checked">(
    initialFeedback ? "checked" : "writing",
  );
  const [feedback, setFeedback] = useState<Feedback | null>(initialFeedback);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  async function check() {
    setState("checking");
    setError(null);
    setOpen(null);
    try {
      const response = await fetch("/api/writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, text, language }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setText(data.feedback.text);
      setFeedback(data.feedback);
      setState("checked");
      requestAnimationFrame(() =>
        results.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    } catch (reason) {
      const code = reason instanceof Error ? reason.message : "";
      setError(ERRORS[code] ?? "Network error");
      setState("writing");
    }
  }

  function edit() {
    setState("writing");
    requestAnimationFrame(() => area.current?.focus());
  }

  function insert(phrase: string) {
    const field = area.current;
    const clean = phrase.replace(/\s*…\s*/g, " ").replace(/\s+([?!.,])/g, "$1").trim();
    const at = field?.selectionStart ?? text.length;
    const before = text.slice(0, at);
    const space = before && !/\s$/.test(before) ? " " : "";
    setText(`${before}${space}${clean} ${text.slice(at)}`.slice(0, 3000));
    requestAnimationFrame(() => {
      field?.focus();
      const caret = at + space.length + clean.length + 1;
      field?.setSelectionRange(caret, caret);
    });
  }

  if (state === "checked" && feedback) {
    return (
      <div ref={results} className="scroll-mt-24 space-y-6">
        <MarkedText feedback={feedback} open={open} onOpen={setOpen} />
        <Results feedback={feedback} model={model} open={open} onOpen={setOpen} onEdit={edit} />
      </div>
    );
  }

  const checking = state === "checking";
  return (
    <div className="space-y-4">
      {phrases.length > 0 ? (
        <div className="space-y-2">
          <p className="text-sm font-medium">{u("Useful phrases: tap to add")}</p>
          <div className="flex flex-wrap gap-2">
            {phrases.map((phrase) => (
              <button
                key={phrase}
                type="button"
                disabled={checking}
                onClick={() => insert(phrase)}
                className="min-h-10 rounded-lg border-2 border-dashed border-border bg-card px-3 text-sm transition-colors hover:border-secondary hover:text-secondary disabled:opacity-50"
              >
                {phrase}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <div className="relative">
        <textarea
          ref={area}
          aria-label={u("Your text")}
          className="paper min-h-[22rem] w-full resize-y rounded-lg border-2 border-border text-lg"
          maxLength={3000}
          lang="en"
          spellCheck={false}
          placeholder={u("Write in English here…")}
          readOnly={checking}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        {checking ? (
          <PenLine className="pen-reader h-8 w-8" strokeWidth={2.4} aria-hidden />
        ) : null}
      </div>
      <p role="status" className={cn("text-base empty:hidden", error ? "text-danger" : "text-muted-foreground")}>
        {error ? u(error) : checking ? u("The teacher's pen is reading your text. It takes a few seconds.") : ""}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Button size="lg" variant="accent" disabled={words < 5 || checking} onClick={check}>
          <Sparkles className="h-4 w-4" aria-hidden />
          {checking ? u("Checking…") : u("Check my text")}
        </Button>
        <WordMeter words={words} goal={minWords} />
      </div>
    </div>
  );
}

function WordMeter({ words, goal }: { words: number; goal: number }) {
  const u = useUi();
  const done = words >= goal;
  return (
    <div className="flex items-center gap-3" aria-live="off">
      <div className="h-3 w-28 overflow-hidden rounded-full bg-muted" aria-hidden>
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-300",
            done ? "bg-success" : "bg-secondary",
          )}
          style={{ width: `${Math.min(100, (words / goal) * 100)}%` }}
        />
      </div>
      <span className="inline-flex items-center gap-1 text-sm tabular-nums text-muted-foreground">
        {words} / {goal} {u("words")}
        {done ? <Check className="animate-check-pop h-4 w-4 text-success" aria-hidden /> : null}
      </span>
    </div>
  );
}

function MarkedText({
  feedback,
  open,
  onOpen,
}: {
  feedback: Feedback;
  open: number | null;
  onOpen: (index: number | null) => void;
}) {
  const u = useUi();
  let order = 0;
  return (
    <div
      className="paper rounded-lg border-2 border-border text-lg whitespace-pre-wrap [--line:3.5rem]"
      lang="en"
      aria-label={u("Your text")}
    >
      {markText(feedback.text, feedback.mistakes).map((part, index) => {
        if (part.mistake === undefined) return <span key={index}>{part.text}</span>;
        const number = part.mistake;
        const { fixed } = feedback.mistakes[number]!;
        const delay = { "--delay": `${300 + order++ * 260}ms` } as React.CSSProperties;
        return (
          <ruby
            key={index}
            role="button"
            tabIndex={0}
            aria-pressed={open === number}
            aria-label={`${part.text} → ${fixed}`}
            className="pen-mark"
            style={delay}
            onClick={() => onOpen(open === number ? null : number)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpen(open === number ? null : number);
              }
            }}
          >
            {part.text}
            {fixed.length <= 28 ? <rt>{fixed}</rt> : null}
          </ruby>
        );
      })}
    </div>
  );
}

function Results({
  feedback,
  model,
  open,
  onOpen,
  onEdit,
}: {
  feedback: Feedback;
  model: string;
  open: number | null;
  onOpen: (index: number | null) => void;
  onEdit: () => void;
}) {
  const u = useUi();
  const { total, previousTotal, scores, mistakes } = feedback;
  const change = total !== null && previousTotal !== null ? total - previousTotal : 0;

  return (
    <div className="space-y-6">
      {feedback.needsHelp ? (
        <div className="rounded-lg border-2 border-primary bg-card p-5">
          <p className="font-semibold">{u("It sounds like things may be hard for you right now.")}</p>
          <p className="mt-1">
            {u("Please tell an adult you trust today. If you are in danger, call the emergency number. You don't have to deal with this alone.")}
          </p>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
        {total !== null ? (
          <div className="stamp grid h-32 w-32 shrink-0 place-content-center rounded-full border-4 border-danger text-center text-danger">
            <p className="font-loud text-4xl font-bold leading-none">{total}</p>
            <p className="pen text-xl leading-none">{u("out of 100")}</p>
          </div>
        ) : null}
        <div className="min-w-60 flex-1 space-y-2">
          <h3 className="font-display text-xl font-bold">
            {mistakes.length === 0
              ? u("No mistakes found!")
              : `${u("Mistakes found:")} ${mistakes.length}`}
          </h3>
          {change > 0 ? (
            <p className="font-semibold text-success">
              +{change} {u("points since last time")}
            </p>
          ) : null}
          {feedback.good ? <p>{feedback.good}</p> : null}
          {feedback.kind === "spelling" ? (
            <p className="text-sm text-muted-foreground">
              {u("This is a simple check of spelling and grammar, without a score.")}{" "}
              <a href="https://languagetool.org" className="underline" rel="noreferrer" target="_blank">
                LanguageTool
              </a>
            </p>
          ) : null}
        </div>
      </div>

      {scores ? (
        <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {CRITERIA.map((name, index) => (
            <div key={name}>
              <div className="flex justify-between text-sm">
                <dt className="font-medium">{u(CRITERIA_LABELS[name])}</dt>
                <dd className="tabular-nums">{scores[name]} / 10</dd>
              </div>
              <div className="mt-1 h-3 overflow-hidden rounded-full bg-muted" aria-hidden>
                <div
                  className={cn(
                    "animate-progress-grow h-full origin-left rounded-full",
                    scores[name] >= 7 ? "bg-success" : scores[name] >= 4 ? "bg-accent" : "bg-danger",
                  )}
                  style={{ width: `${scores[name] * 10}%`, animationDelay: `${400 + index * 150}ms` }}
                />
              </div>
            </div>
          ))}
        </dl>
      ) : null}

      {mistakes.length > 0 ? (
        <section className="space-y-2">
          <h3 className="font-display text-lg font-bold">{u("What to fix")}</h3>
          <ul className="divide-y-2 divide-border border-y-2 border-border">
            {mistakes.map((item, index) => (
              <li key={`${item.original}-${index}`}>
                <button
                  type="button"
                  className={cn(
                    "w-full px-2 py-3 text-left transition-colors hover:bg-muted",
                    open === index && "bg-muted",
                  )}
                  onClick={() => onOpen(open === index ? null : index)}
                >
                  <span lang="en" className="flex flex-wrap items-baseline gap-x-3 text-lg">
                    <s className="text-muted-foreground decoration-danger decoration-2">{item.original}</s>
                    <span className="pen text-2xl font-semibold leading-tight">{item.fixed}</span>
                  </span>
                  <span className="mt-0.5 block text-sm">{item.why}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {feedback.next ? (
        <p className="flex gap-3 rounded-lg bg-accent/20 p-4">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden />
          <span>
            <b>{u("Practise next:")}</b> {feedback.next}
          </span>
        </p>
      ) : null}

      <div className="space-y-2">
        {feedback.corrected && mistakes.length > 0 ? (
          <details className="rounded-lg border-2 border-border bg-card p-4">
            <summary className="cursor-pointer font-semibold">{u("Your text without mistakes")}</summary>
            <p lang="en" className="mt-3 whitespace-pre-wrap leading-relaxed">{feedback.corrected}</p>
          </details>
        ) : null}
        <details className="rounded-lg border-2 border-border bg-card p-4">
          <summary className="cursor-pointer font-semibold">{u("Example answer")}</summary>
          <p lang="en" className="mt-3 leading-relaxed">{model}</p>
        </details>
      </div>

      <Button size="lg" onClick={onEdit}>
        <Pencil className="h-4 w-4" aria-hidden />
        {u("Improve and check again")}
      </Button>
    </div>
  );
}
