"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { LevelLadder } from "@/components/placement/level-ladder";
import { useUxOptional } from "@/components/providers/ux-provider";
import { Link, useRouter } from "@/i18n/navigation";
import type { PlacementStep } from "@/services/placement-service";

type Asking = Extract<PlacementStep, { done: false }>;
type Result = Extract<PlacementStep, { done: true }>;

const newSeed = () => Math.random().toString(36).slice(2, 12);

export function PlacementTest() {
  const t = useTranslations("placement");
  const ux = useUxOptional();
  const router = useRouter();
  const seed = useRef("");
  const [answers, setAnswers] = useState<(number | null)[][]>([]);
  const [step, setStep] = useState<Asking | null>(null);
  const [current, setCurrent] = useState<(number | null)[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const heading = useRef<HTMLHeadingElement>(null);
  const index = current.length;
  const question = step?.questions[index];

  useEffect(() => {
    if (question || result) heading.current?.focus();
  }, [question, result]);

  const load = async (all: (number | null)[][]) => {
    setAnswers(all);
    setState("loading");
    const response = await fetch("/api/placement", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ seed: seed.current, answers: all }),
    }).catch(() => null);
    if (!response?.ok) return setState("error");
    const next: PlacementStep = await response.json();
    setState("idle");
    setCurrent([]);
    if (next.done) {
      setStep(null);
      setResult(next);
      ux?.celebrate({ intensity: "strong" });
      router.refresh();
    } else {
      setStep(next);
    }
  };

  const start = () => {
    seed.current = newSeed();
    setResult(null);
    void load([]);
  };

  const answer = (choice: number | null) => {
    if (!step) return;
    const given = [...current, choice];
    setCurrent(given);
    if (given.length === step.questions.length) void load([...answers, given]);
  };

  if (state === "error") {
    return (
      <div role="alert" className="mx-auto max-w-xl space-y-4 rounded-3xl border border-border bg-card p-8">
        <p className="text-lg">{t("failed")}</p>
        <Button onClick={() => load(answers)}>{t("again")}</Button>
      </div>
    );
  }

  if (result) {
    return (
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 ref={heading} tabIndex={-1} className="font-display text-3xl font-bold tracking-tight outline-none">
            {t("resultTitle", { level: result.level.toUpperCase() })}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            {t("resultText", { right: result.right, asked: result.asked, level: result.level.toUpperCase() })}
          </p>
        </div>
        <LevelLadder current={result.level} />
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={`/courses/${result.level}`}>{t("go", { level: result.level.toUpperCase() })}</Link>
          </Button>
          <Button size="lg" variant="outline" onClick={start}>
            {t("retake")}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{t("honest")}</p>
      </div>
    );
  }

  if (!step || (!question && state === "loading")) {
    return step || state === "loading" ? (
      <p role="status" className="py-24 text-center text-lg text-muted-foreground">
        {t("loading")}
      </p>
    ) : (
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">{t("title")}</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{t("intro")}</p>
        </div>
        <LevelLadder />
        <ul className="space-y-2">
          {(["rule1", "rule2", "rule3"] as const).map((rule) => (
            <li key={rule} className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
              {t(rule)}
            </li>
          ))}
        </ul>
        <Button size="lg" onClick={start}>
          {t("start")}
        </Button>
      </div>
    );
  }

  return (
    <div data-level={step.level} className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between text-sm font-medium text-muted-foreground">
        <span>{t("part", { level: step.level.toUpperCase() })}</span>
        <span>{t("question", { number: index + 1, total: step.questions.length })}</span>
      </div>
      <div className="flex gap-1.5" aria-hidden>
        {step.questions.map((_, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= index ? "bg-primary" : "bg-muted"}`} />
        ))}
      </div>
      {question ? (
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8" lang="en">
          {question.text ? <p className="mb-5 rounded-xl bg-muted px-4 py-3 text-lg">{question.text}</p> : null}
          <h1 ref={heading} tabIndex={-1} className="text-2xl font-semibold leading-snug outline-none">
            {question.question}
          </h1>
          <div className="mt-6 grid gap-2.5">
            {question.options.map((option, i) => (
              <button
                key={option}
                type="button"
                onClick={() => answer(i)}
                className="rounded-xl border-2 border-border px-4 py-3 text-left text-lg transition-colors hover:border-primary hover:bg-primary/5"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <Button variant="ghost" onClick={() => answer(null)}>
        {t("dontKnow")}
      </Button>
    </div>
  );
}
