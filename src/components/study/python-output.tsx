"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { runPython, type PythonResult } from "@/lib/python-runtime";

const EXPLAINED = [
  "SyntaxError",
  "IndentationError",
  "NameError",
  "TypeError",
  "ValueError",
  "ZeroDivisionError",
  "IndexError",
  "KeyError",
  "AttributeError",
  "EOFError",
  "RecursionError",
];

export type PythonState = ReturnType<typeof usePython>;

export function usePython() {
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState(false);
  const [result, setResult] = useState<PythonResult | null>(null);
  const [failure, setFailure] = useState<"timeout" | "failed" | null>(null);
  const running = useRef(false);

  const run = async (code: string, inputs: string[], show: boolean) => {
    if (running.current) return null;
    running.current = true;
    setBusy(true);
    setFailure(null);
    const timer = window.setTimeout(() => setSlow(true), 900);
    try {
      const results = await runPython(code, inputs, show);
      setResult(results[0] ?? null);
      return results;
    } catch (reason) {
      setResult(null);
      setFailure(reason === "timeout" ? "timeout" : "failed");
      return null;
    } finally {
      window.clearTimeout(timer);
      running.current = false;
      setSlow(false);
      setBusy(false);
    }
  };

  return { busy, slow, result, failure, run };
}

export function ProgramError({ result }: { result: PythonResult }) {
  const t = useTranslations("study");
  if (!result.error) return null;
  const kind = result.kind && EXPLAINED.includes(result.kind) ? result.kind : null;
  return (
    <div className="mt-2 space-y-1">
      <p className="font-mono text-sm text-[#ff9db0]">
        {result.line ? `${t("line", { line: result.line })}: ` : ""}
        {result.error}
      </p>
      {kind ? <p className="font-sans text-sm text-white/90">{t(`errors.${kind}`)}</p> : null}
    </div>
  );
}

export function ProgramOutput({ state }: { state: Pick<PythonState, "result" | "failure"> }) {
  const t = useTranslations("study");
  if (state.failure) {
    return (
      <p role="alert" className="text-sm font-medium text-danger">
        {t(state.failure === "timeout" ? "timeout" : "pythonFailed")}
      </p>
    );
  }
  if (!state.result) return null;
  return (
    <div className="code-surface rounded-xl p-4" role="status">
      <p className="mb-1 font-sans text-xs text-white/60">{t("output")}</p>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words">
        {state.result.output || (state.result.error ? "" : t("noOutput"))}
      </pre>
      <ProgramError result={state.result} />
    </div>
  );
}
