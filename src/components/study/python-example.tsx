"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { CodeEditor } from "@/components/study/code-editor";
import { ProgramOutput, usePython } from "@/components/study/python-output";

/** An example that can be changed and run. */
export function PythonExample({ code: original }: { code: string }) {
  const t = useTranslations("study");
  const [code, setCode] = useState(original);
  const [stdin, setStdin] = useState("");
  const python = usePython();
  const asks = /\binput\(/.test(code);
  const run = () => python.run(code, [stdin], true);

  return (
    <div className="space-y-3">
      <CodeEditor value={code} onChange={setCode} language="python" label={t("code")} onRun={run} />
      {asks ? (
        <label className="block text-sm font-medium">
          {t("stdin")}
          <textarea
            value={stdin}
            onChange={(event) => setStdin(event.target.value)}
            rows={2}
            className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 font-mono text-base"
          />
        </label>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={run} disabled={python.busy}>
          <Play className="h-4 w-4" aria-hidden />
          {python.busy ? t("running") : t("run")}
        </Button>
        {code !== original ? (
          <Button size="sm" variant="ghost" onClick={() => setCode(original)}>
            <RotateCcw className="h-4 w-4" aria-hidden />
            {t("reset")}
          </Button>
        ) : null}
      </div>
      {python.busy && python.slow ? <p className="text-sm text-muted-foreground">{t("loadingPython")}</p> : null}
      <ProgramOutput state={python} />
    </div>
  );
}
