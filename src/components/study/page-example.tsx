"use client";

import { useEffect, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { CodeEditor } from "@/components/study/code-editor";
import { isPage, PagePreview } from "@/components/study/page-preview";
import { Button } from "@/components/ui/button";

/** An example that can be changed. A page redraws itself, a program waits for the button. */
export function PageExample({ code: original, language }: { code: string; language: "page" | "js" }) {
  const t = useTranslations("study");
  const page = isPage(original);
  const [code, setCode] = useState(original);
  const [run, setRun] = useState<{ id: number; code: string } | null>(page ? { id: 0, code: original } : null);
  const start = (next: string) => setRun((old) => ({ id: (old?.id ?? 0) + 1, code: next }));

  useEffect(() => {
    if (!page) return;
    const timer = window.setTimeout(() => {
      setRun((old) => (old?.code === code ? old : { id: (old?.id ?? 0) + 1, code }));
    }, 600);
    return () => window.clearTimeout(timer);
  }, [code, page]);

  return (
    <div className="space-y-3">
      <CodeEditor
        value={code}
        onChange={setCode}
        language={page ? "page" : language}
        label={t("code")}
        onRun={() => start(code)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant={page ? "outline" : "primary"} onClick={() => start(code)}>
          <Play className="h-4 w-4" aria-hidden />
          {t(page && run ? "again" : "run")}
        </Button>
        {code !== original ? (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setCode(original);
              if (page) start(original);
            }}
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            {t("reset")}
          </Button>
        ) : null}
      </div>
      {run ? <PagePreview key={run.id} code={run.code} /> : null}
    </div>
  );
}
