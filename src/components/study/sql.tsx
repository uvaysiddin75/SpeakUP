"use client";

import { useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { CodeEditor } from "@/components/study/code-editor";
import { SqlTable } from "@/components/study/sql-table";
import { Button } from "@/components/ui/button";
import { SHOP_SQL } from "@/data/study/shop";
import { runSql, type SqlResult } from "@/lib/python-runtime";

const EXPLAINED = [
  ["no such table", "noTable"],
  ["no such column", "noColumn"],
  ["syntax error", "syntax"],
  ["incomplete input", "syntax"],
  ["unrecognized token", "syntax"],
  ["ambiguous column", "ambiguous"],
  ["misuse of aggregate", "aggregate"],
  ["UNIQUE constraint", "unique"],
  ["FOREIGN KEY constraint", "foreign"],
  ["NOT NULL constraint", "notNull"],
] as const;

export function useSql() {
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState(false);
  const [failure, setFailure] = useState<"timeout" | "sqlFailed" | null>(null);
  const running = useRef(false);

  const run = async (scripts: Parameters<typeof runSql>[0]) => {
    if (running.current) return null;
    running.current = true;
    setBusy(true);
    setFailure(null);
    const timer = window.setTimeout(() => setSlow(true), 900);
    try {
      return await runSql(scripts);
    } catch (reason) {
      setFailure(reason === "timeout" ? "timeout" : "sqlFailed");
      return null;
    } finally {
      window.clearTimeout(timer);
      running.current = false;
      setSlow(false);
      setBusy(false);
    }
  };
  return { busy, slow, failure, run };
}

export function SqlStatus({ state }: { state: Pick<ReturnType<typeof useSql>, "busy" | "slow" | "failure"> }) {
  const t = useTranslations("study");
  if (state.failure) {
    return (
      <p role="alert" className="text-sm font-medium text-danger">
        {t(state.failure === "timeout" ? "timeout" : "sql.failed")}
      </p>
    );
  }
  return state.busy && state.slow ? <p className="text-sm text-muted-foreground">{t("sql.loading")}</p> : null;
}

export function SqlAnswer({ result }: { result: SqlResult }) {
  const t = useTranslations("study.sql");
  if (result.error) {
    const known = EXPLAINED.find(([text]) => result.error!.includes(text));
    return (
      <div role="status" className="space-y-1 rounded-xl bg-danger/10 px-4 py-3 text-sm">
        <p className="font-mono">{result.error}</p>
        {known ? <p>{t(`errors.${known[1]}`)}</p> : null}
      </div>
    );
  }
  if (!result.columns) {
    return (
      <p role="status" className="rounded-xl bg-muted px-4 py-3 text-sm">
        {result.changed ? t("changed", { count: result.changed }) : t("nothing")}
      </p>
    );
  }
  return (
    <div role="status" className="space-y-1.5">
      <SqlTable columns={result.columns} rows={result.rows} />
      <p className="text-sm text-muted-foreground">{t("rows", { count: result.rows.length })}</p>
    </div>
  );
}

/** An example query that can be changed and run. */
export function SqlExample({ code: original }: { code: string }) {
  const t = useTranslations("study");
  const [code, setCode] = useState(original);
  const [result, setResult] = useState<SqlResult | null>(null);
  const sql = useSql();
  const run = async () => setResult((await sql.run([[SHOP_SQL, code]]))?.[0] ?? null);
  return (
    <div className="space-y-3">
      <CodeEditor value={code} onChange={setCode} language="sql" label={t("code")} onRun={run} />
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={run} disabled={sql.busy}>
          <Play className="h-4 w-4" aria-hidden />
          {sql.busy ? t("running") : t("run")}
        </Button>
        {code !== original ? (
          <Button size="sm" variant="ghost" onClick={() => setCode(original)}>
            <RotateCcw className="h-4 w-4" aria-hidden />
            {t("reset")}
          </Button>
        ) : null}
      </div>
      <SqlStatus state={sql} />
      {result ? <SqlAnswer result={result} /> : null}
    </div>
  );
}

/** Column names don't matter. The order of rows matters only if the task asks for it. */
export function sameTable(a: SqlResult, b: SqlResult, ordered: boolean) {
  const list = ({ rows }: SqlResult) => {
    const lines = rows.map((row) => JSON.stringify(row.map((cell) => (typeof cell === "number" ? Math.round(cell * 100) / 100 : cell))));
    return JSON.stringify(ordered ? lines : lines.sort());
  };
  return !a.error && !b.error && Boolean(a.columns) === Boolean(b.columns) && list(a) === list(b);
}
