"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Eye, Lightbulb, Play, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useUxOptional } from "@/components/providers/ux-provider";
import { AiExplanation } from "@/components/quiz/ai-explanation";
import { CodeEditor } from "@/components/study/code-editor";
import { ProgramError, ProgramOutput, usePython } from "@/components/study/python-output";
import { GitTerminal, type PageGoal } from "@/components/study/git-terminal";
import { sameTable, SqlAnswer, SqlStatus, useSql } from "@/components/study/sql";
import { PagePreview, type PageTest } from "@/components/study/page-preview";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { readNumber } from "@/lib/read-number";
import { OTHER_SHOP_SQL, SHOP_SQL } from "@/data/study/shop";
import { sameOutput, type PythonResult, type SqlResult } from "@/lib/python-runtime";
import { cn } from "@/lib/utils";

/** The lesson's questions in the learner's language, prepared on the server. */
export type PageCheck =
  | { kind: "choice"; q: string; options: { text: string; right: boolean }[]; why: string }
  | { kind: "number"; q: string; answer: number; why: string }
  | { kind: "python"; q: string; start: string; tests: [string, string][]; hint: string; solution: string }
  | { kind: "page" | "js"; q: string; start: string; tests: PageTest[]; hint: string; solution: string }
  | { kind: "sql"; q: string; start: string; solution: string; hint: string; ordered?: boolean; after?: string }
  | { kind: "git"; q: string; setup: readonly string[]; goals: PageGoal[]; hint: string; solution: readonly string[] };

type CheckProps<K extends PageCheck["kind"]> = {
  check: Extract<PageCheck, { kind: K }>;
  storageKey: string;
  onSolved: () => void;
  /** Where the question is, for the AI. Null: no AI is set up. */
  place: { source: "study"; course: string; lesson: string; index: number } | null;
};

export function StudyChecks({
  course,
  lesson,
  checks,
  wasDone,
  next,
  ai,
}: {
  course: string;
  lesson: string;
  checks: PageCheck[];
  wasDone: boolean;
  next: { href: string; title: string } | null;
  ai: boolean;
}) {
  const t = useTranslations("study");
  const ux = useUxOptional();
  const [solved, setSolved] = useState<ReadonlySet<number>>(new Set());
  const [saving, setSaving] = useState<"idle" | "saving" | "saved" | "error">(wasDone ? "saved" : "idle");
  const all = solved.size === checks.length;

  const save = async () => {
    setSaving("saving");
    const response = await fetch("/api/study", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ course, lesson }),
    }).catch(() => null);
    setSaving(response?.ok ? "saved" : "error");
    if (response?.ok) ux?.celebrate({ intensity: "soft" });
  };

  const markSolved = (index: number) => {
    if (solved.has(index)) return;
    ux?.play("correct");
    const updated = new Set(solved).add(index);
    setSolved(updated);
    if (updated.size === checks.length && saving !== "saved") void save();
  };

  return (
    <section aria-labelledby="checks" className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="checks" className="font-display text-2xl font-bold">
          {t("checks")}
        </h2>
        <p className="text-sm text-muted-foreground" role="status">
          {t("solved", { done: solved.size, total: checks.length })}
        </p>
      </div>

      <ol className="space-y-5">
        {checks.map((check, index) => {
          const props = {
            storageKey: `speakup_code_${course}_${lesson}_${index}`,
            onSolved: () => markSolved(index),
            place: ai ? ({ source: "study", course, lesson, index } as const) : null,
          };
          return (
            <li key={index} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <p className="mb-4 flex gap-3 font-medium">
                <span
                  aria-hidden
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                    solved.has(index) ? "bg-success text-white dark:text-[#06291a]" : "bg-muted text-muted-foreground",
                  )}
                >
                  {solved.has(index) ? <Check className="h-4 w-4" /> : index + 1}
                </span>
                <span className="whitespace-pre-line pt-0.5">{check.q}</span>
              </p>
              {check.kind === "choice" ? <Choice check={check} {...props} /> : null}
              {check.kind === "number" ? <NumberAnswer check={check} {...props} /> : null}
              {check.kind === "python" ? <PythonTask check={check} {...props} /> : null}
              {check.kind === "page" || check.kind === "js" ? <PageTask check={check} {...props} /> : null}
              {check.kind === "sql" ? <SqlTask check={check} {...props} /> : null}
              {check.kind === "git" ? <GitTerminal {...check} onSolved={props.onSolved} /> : null}
            </li>
          );
        })}
      </ol>

      {all || saving === "saved" ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-primary p-6 text-primary-foreground">
          <div role="status">
            <p className="font-display text-xl font-bold">{t("lessonDone")}</p>
            <p className="mt-1 opacity-90">
              {saving === "error" ? t("saveFailed") : saving === "saving" ? t("saving") : t("lessonSaved")}
            </p>
          </div>
          {saving === "error" ? (
            <Button variant="accent" onClick={save}>
              {t("saveAgain")}
            </Button>
          ) : (
            <Button asChild variant="accent" className="h-auto min-h-11 whitespace-normal py-2.5 text-left">
              <Link href={next?.href ?? `/study/${course}`}>{next ? t("nextLesson", { title: next.title }) : t("toCourse")}</Link>
            </Button>
          )}
        </div>
      ) : null}
    </section>
  );
}

function Verdict({ right, children }: { right: boolean; children: React.ReactNode }) {
  return (
    <p
      role="status"
      className={cn(
        "animate-fade-in mt-4 flex gap-2 rounded-xl px-4 py-3 text-sm",
        right ? "bg-success/10" : "bg-danger/10",
      )}
    >
      {right ? (
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
      ) : (
        <X className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden />
      )}
      <span className="whitespace-pre-line">{children}</span>
    </p>
  );
}

function Choice({ check, onSolved, place }: CheckProps<"choice">) {
  const t = useTranslations("study");
  const [picked, setPicked] = useState<number | null>(null);
  const right = picked !== null && check.options[picked]!.right;
  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-2">
        {check.options.map((option, index) => (
          <button
            key={index}
            type="button"
            disabled={right}
            aria-pressed={picked === index}
            onClick={() => {
              setPicked(index);
              if (option.right) onSolved();
            }}
            className={cn(
              "whitespace-pre-line rounded-xl border-2 border-border px-4 py-3 text-left transition-colors enabled:hover:border-primary",
              picked === index && (right ? "border-success bg-success/10" : "border-danger bg-danger/10"),
            )}
          >
            {option.text}
          </button>
        ))}
      </div>
      {picked !== null ? <Verdict right={right}>{right ? check.why : t("tryAgain")}</Verdict> : null}
      {picked !== null && !right ? (
        <>
          {place ? (
            <AiExplanation key={picked} auto request={{ ...place, answer: check.options[picked]!.text }} />
          ) : null}
          <Why text={check.why} />
        </>
      ) : null}
    </div>
  );
}

function NumberAnswer({ check, onSolved, place }: CheckProps<"number">) {
  const t = useTranslations("study");
  const [text, setText] = useState("");
  const [state, setState] = useState<"idle" | "right" | "wrong" | "unreadable">("idle");
  const [tries, setTries] = useState(0);

  const submit = () => {
    const value = readNumber(text);
    if (Number.isNaN(value)) return setState("unreadable");
    const right = Math.abs(value - check.answer) < (Number.isInteger(check.answer) ? 1e-9 : 0.0051);
    setState(right ? "right" : "wrong");
    if (right) onSolved();
    else setTries(tries + 1);
  };

  return (
    <div>
      <form
        className="flex flex-wrap gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <input
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            if (state !== "right") setState("idle");
          }}
          readOnly={state === "right"}
          inputMode="text"
          autoComplete="off"
          aria-label={t("yourAnswer")}
          placeholder={t("yourAnswer")}
          className="h-11 w-44 rounded-xl border-2 border-border bg-background px-4 text-lg outline-none focus:border-primary"
        />
        <Button type="submit" disabled={!text.trim() || state === "right"}>
          {t("check")}
        </Button>
      </form>
      {state === "unreadable" ? <Verdict right={false}>{t("notNumber")}</Verdict> : null}
      {state === "right" ? <Verdict right>{check.why}</Verdict> : null}
      {state === "wrong" ? <Verdict right={false}>{t("tryAgain")}</Verdict> : null}
      {state === "wrong" && place ? <AiExplanation key={text} auto request={{ ...place, answer: text }} /> : null}
      {tries >= 2 && state !== "right" ? <Why text={check.why} /> : null}
    </div>
  );
}

/** The explanation of the lesson, opened when the learner wants it. */
function Why({ text }: { text: string }) {
  const t = useTranslations("study");
  const [shown, setShown] = useState(false);
  return shown ? (
    <p className="mt-3 whitespace-pre-line rounded-xl bg-muted px-4 py-3 text-sm">{text}</p>
  ) : (
    <Button variant="ghost" size="sm" className="mt-2" onClick={() => setShown(true)}>
      <Eye className="h-4 w-4" aria-hidden />
      {t("explainWhy")}
    </Button>
  );
}

function readDraft(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** The learner's code survives a reload on this device. */
function useDraft(key: string, start: string) {
  const [code, setCode] = useState(start);
  useEffect(() => {
    const draft = readDraft(key);
    // The server can't know the draft, so it is read after the first paint.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (draft) setCode(draft);
  }, [key]);
  const update = (value: string) => {
    setCode(value);
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Private mode: the draft just isn't kept.
    }
  };
  return [code, update] as const;
}

function Help({ hint, solution, tries, onSolution }: { hint: string; solution: string; tries: number; onSolution: (code: string) => void }) {
  const t = useTranslations("study");
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size="sm" variant="ghost" onClick={() => setOpen(!open)} aria-expanded={open}>
        <Lightbulb className="h-4 w-4" aria-hidden />
        {t("hint")}
      </Button>
      {tries >= 3 ? (
        <Button size="sm" variant="ghost" onClick={() => onSolution(solution)}>
          <Eye className="h-4 w-4" aria-hidden />
          {t("solution")}
        </Button>
      ) : null}
      {open ? <p className="w-full whitespace-pre-line rounded-xl bg-muted px-4 py-3 text-sm">{hint}</p> : null}
    </>
  );
}

function PythonTask({ check, storageKey, onSolved, place }: CheckProps<"python">) {
  const t = useTranslations("study");
  const [code, setCode] = useDraft(storageKey, check.start);
  const [tries, setTries] = useState(0);
  const [verdict, setVerdict] = useState<{ right: true } | { right: false; test: number; result: PythonResult } | null>(null);
  const python = usePython();
  const wrong = verdict && !verdict.right ? verdict : null;

  const submit = async () => {
    setVerdict(null);
    const results = await python.run(code, check.tests.map(([input]) => input), false);
    if (!results) return setTries((n) => n + 1);
    const failed = results.findIndex(
      (result, i) => result.error !== null || !sameOutput(result.output, check.tests[i]![1]),
    );
    if (failed < 0) {
      setVerdict({ right: true });
      onSolved();
    } else {
      setTries((n) => n + 1);
      setVerdict({ right: false, test: failed, result: results[failed]! });
    }
  };

  return (
    <div className="space-y-3">
      <CodeEditor value={code} onChange={setCode} language="python" label={t("code")} onRun={submit} />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={submit} disabled={python.busy || !code.trim()}>
          <Play className="h-4 w-4" aria-hidden />
          {python.busy ? t("running") : t("checkCode")}
        </Button>
        <Help hint={check.hint} solution={check.solution} tries={tries} onSolution={setCode} />
      </div>
      {python.busy && python.slow ? <p className="text-sm text-muted-foreground">{t("loadingPython")}</p> : null}
      {python.failure ? <ProgramOutput state={{ result: null, failure: python.failure }} /> : null}
      {verdict?.right ? <Verdict right>{t("codeRight", { count: check.tests.length })}</Verdict> : null}
      {wrong ? (
        <div role="status" className="code-surface space-y-3 rounded-xl p-4">
          {check.tests[wrong.test]![0] ? <Sample label={t("given")} text={check.tests[wrong.test]![0]} /> : null}
          <Sample label={t("expected")} text={check.tests[wrong.test]![1]} />
          <Sample label={t("got")} text={wrong.result.output || t("noOutput")} />
          <ProgramError result={wrong.result} />
        </div>
      ) : null}
      {wrong && place ? (
        <AiExplanation
          key={tries}
          request={{
            ...place,
            answer: code,
            result: `input: ${check.tests[wrong.test]![0]}\nexpected: ${check.tests[wrong.test]![1]}\ngot: ${wrong.result.output}\nerror: ${JSON.stringify(wrong.result.error)}`.slice(0, 1000),
          }}
        />
      ) : null}
    </div>
  );
}

function Sample({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="font-sans text-xs text-white/60">{label}</p>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words">{text}</pre>
    </div>
  );
}

function PageTask({ check, storageKey, onSolved, place }: CheckProps<"page" | "js">) {
  const t = useTranslations("study");
  const [code, setCode] = useDraft(storageKey, check.start);
  const [run, setRun] = useState<{ id: number; code: string } | null>(null);
  const [passed, setPassed] = useState<boolean[] | null>(null);
  const [tries, setTries] = useState(0);
  const count = useRef(0);

  const submit = () => {
    setPassed(null);
    setRun({ id: ++count.current, code });
  };

  return (
    <div className="space-y-3">
      <CodeEditor value={code} onChange={setCode} language={check.kind} label={t("code")} onRun={submit} />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={submit} disabled={!code.trim()}>
          <Play className="h-4 w-4" aria-hidden />
          {t("checkCode")}
        </Button>
        <Help hint={check.hint} solution={check.solution} tries={tries} onSolution={setCode} />
      </div>
      {run ? (
        <PagePreview
          key={run.id}
          code={run.code}
          tests={check.tests}
          onResult={(results) => {
            setPassed(results);
            if (results.every(Boolean)) onSolved();
            else setTries((n) => n + 1);
          }}
        />
      ) : null}
      {passed ? (
        <ul role="status" className="space-y-1.5 rounded-xl bg-muted px-4 py-3 text-sm">
          {check.tests.map((test, index) => (
            <li key={index} className="flex gap-2">
              {passed[index] ? (
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-label={t("passed")} />
              ) : (
                <X className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-label={t("notYet")} />
              )}
              {test.says}
            </li>
          ))}
        </ul>
      ) : null}
      {passed && !passed.every(Boolean) && place ? (
        <AiExplanation
          key={tries}
          request={{
            ...place,
            answer: run!.code || "-",
            result: check.tests
              .filter((_, index) => !passed[index])
              .map((test) => `not done: ${test.says}`)
              .join("\n")
              .slice(0, 1000),
          }}
        />
      ) : null}
    </div>
  );
}

function SqlTask({ check, storageKey, onSolved, place }: CheckProps<"sql">) {
  const t = useTranslations("study");
  const [code, setCode] = useDraft(storageKey, check.start);
  const [tries, setTries] = useState(0);
  const [answer, setAnswer] = useState<{ right: boolean; result: SqlResult; wanted: SqlResult; chance: boolean } | null>(null);
  const sql = useSql();

  const submit = async () => {
    setAnswer(null);
    // For a change in the tables we look at what is in them afterwards.
    const tail = check.after ? `;\n${check.after}` : "";
    const databases = [SHOP_SQL, OTHER_SHOP_SQL];
    const results = await sql.run(databases.flatMap((setup) => [[setup, code + tail] as const, [setup, check.solution + tail] as const]));
    if (!results) return;
    const [result, wanted, other, otherWanted] = results as [SqlResult, SqlResult, SqlResult, SqlResult];
    const here = sameTable(result, wanted, Boolean(check.ordered));
    const right = here && sameTable(other, otherWanted, Boolean(check.ordered));
    setAnswer({ right, result, wanted, chance: here && !right });
    if (right) onSolved();
    else setTries((n) => n + 1);
  };

  return (
    <div className="space-y-3">
      <CodeEditor value={code} onChange={setCode} language="sql" label={t("code")} onRun={submit} />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={submit} disabled={sql.busy || !code.trim()}>
          <Play className="h-4 w-4" aria-hidden />
          {sql.busy ? t("running") : t("sql.check")}
        </Button>
        <Help hint={check.hint} solution={check.solution} tries={tries} onSolution={setCode} />
      </div>
      <SqlStatus state={sql} />
      {answer ? (
        <div className="space-y-3">
          <Verdict right={answer.right}>
            {t(answer.right ? "sql.right" : answer.chance ? "sql.chance" : "sql.wrong")}
          </Verdict>
          <SqlAnswer result={answer.result} />
          {!answer.right && !answer.chance && !answer.result.error ? (
            <div>
              <p className="mb-1.5 text-sm font-medium">{t("expected")}</p>
              <SqlAnswer result={answer.wanted} />
            </div>
          ) : null}
          {!answer.right && place ? (
            <AiExplanation
              key={tries}
              request={{
                ...place,
                answer: code,
                result: `got: ${JSON.stringify(answer.result)}`.slice(0, 480) + `\nwanted: ${JSON.stringify(answer.wanted)}`.slice(0, 480),
              }}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
