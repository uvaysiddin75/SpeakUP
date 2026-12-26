"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Circle, Lightbulb, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { GitGoal } from "@/data/study/types";
import { play, reached, type, type Repo } from "@/lib/git-sim";
import { cn } from "@/lib/utils";

type Line = { command: string; output: string };
export type PageGoal = { goal: GitGoal; says: string };

/** A terminal with a practice repository. With goals it is a task, without them a place to play. */
export function GitTerminal({
  setup,
  goals = [],
  hint,
  solution,
  onSolved,
}: {
  setup: readonly string[];
  goals?: readonly PageGoal[];
  hint?: string;
  solution?: readonly string[];
  onSolved?: () => void;
}) {
  const t = useTranslations("study");
  const [repo, setRepo] = useState<Repo>(() => play(setup));
  const [lines, setLines] = useState<Line[]>([]);
  const [text, setText] = useState("");
  const [back, setBack] = useState(0);
  const [help, setHelp] = useState<"none" | "hint" | "solution">("none");
  const [solved, setSolved] = useState(false);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines]);

  const run = () => {
    const command = text.trim();
    setText("");
    setBack(0);
    if (!command) return;
    if (command === "clear") return setLines([]);
    const [next, output] = type(repo, command);
    setRepo(next);
    setLines((all) => [...all.slice(-60), { command, output }]);
    if (!solved && goals.length && goals.every(({ goal }) => reached(next, goal))) {
      setSolved(true);
      onSolved?.();
    }
  };

  /** Arrow keys go through the commands that were typed before. */
  const recall = (step: number) => {
    const position = Math.min(Math.max(back + step, 0), lines.length);
    setBack(position);
    setText(position ? lines[lines.length - position]!.command : "");
  };

  return (
    <div className="space-y-3">
      <div className="code-surface rounded-xl">
        <div ref={screen} role="log" className="max-h-80 min-h-28 overflow-y-auto p-4 pb-1">
          {lines.length === 0 ? <p className="font-sans text-sm text-white/60">{t("git.empty")}</p> : null}
          {lines.map((line, index) => (
            <div key={index} className="mb-2">
              <p className="break-words">
                <span className="code-string">$ </span>
                {line.command}
              </p>
              {line.output ? <pre className="whitespace-pre-wrap break-words text-white/80">{line.output}</pre> : null}
            </div>
          ))}
        </div>
        <form
          className="flex items-center gap-2 px-4 pb-3 pt-1"
          onSubmit={(event) => {
            event.preventDefault();
            run();
          }}
        >
          <span className="code-string" aria-hidden>$</span>
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                event.preventDefault();
                recall(event.key === "ArrowUp" ? 1 : -1);
              }
            }}
            aria-label={t("git.command")}
            placeholder="git status"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className="h-11 w-full min-w-0 bg-transparent outline-none placeholder:text-white/35 focus-visible:outline-none"
          />
          <button type="submit" className="h-10 shrink-0 rounded-full bg-white/12 px-4 font-sans text-sm font-semibold hover:bg-white/20">
            Enter
          </button>
        </form>
      </div>

      {goals.length ? (
        <ul className="space-y-1.5 text-sm" aria-label={t("git.goals")}>
          {goals.map(({ goal, says }, index) => {
            const done = solved || reached(repo, goal);
            return (
              <li key={index} className={cn("flex gap-2", !done && "text-muted-foreground")}>
                {done ? (
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-label={t("passed")} />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0" aria-label={t("notYet")} />
                )}
                {says}
              </li>
            );
          })}
        </ul>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setRepo(play(setup));
            setLines([]);
          }}
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          {t("git.restart")}
        </Button>
        {hint ? (
          <Button size="sm" variant="ghost" aria-expanded={help !== "none"} onClick={() => setHelp(help === "none" ? "hint" : "none")}>
            <Lightbulb className="h-4 w-4" aria-hidden />
            {t("hint")}
          </Button>
        ) : null}
        {hint && help === "hint" && lines.length >= 3 ? (
          <Button size="sm" variant="ghost" onClick={() => setHelp("solution")}>
            {t("showWhy")}
          </Button>
        ) : null}
      </div>
      {help !== "none" && hint ? (
        <div className="space-y-2 rounded-xl bg-muted px-4 py-3 text-sm">
          <p className="whitespace-pre-line">{hint}</p>
          {help === "solution" ? <pre className="overflow-x-auto font-mono">{solution?.join("\n")}</pre> : null}
        </div>
      ) : null}
    </div>
  );
}
