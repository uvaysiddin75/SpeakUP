"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

type Request =
  | { source: "quiz" | "practice"; id: string; answer: string }
  | { source: "study"; course: string; lesson: string; index: number; answer: string; result?: string };

/**
 * Asks the AI why an answer is right or wrong. With `auto` it asks by itself and stays silent
 * when there is no answer. Give it a new key for a new answer.
 */
export function AiExplanation({ request, auto = false }: { request: Request; auto?: boolean }) {
  const t = useTranslations("explain");
  const locale = useLocale();
  const [state, setState] = useState<"idle" | "loading" | "none" | { text: string }>(auto ? "loading" : "idle");
  const body = JSON.stringify({ ...request, language: locale });
  const active = state === "loading";

  useEffect(() => {
    if (!active) return;
    const abort = new AbortController();
    fetch("/api/explain", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      signal: abort.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { text: string | null } | null) => setState(data?.text ? { text: data.text } : "none"))
      .catch(() => {
        if (!abort.signal.aborted) setState("none");
      });
    return () => abort.abort();
  }, [active, body]);

  if (state === "idle") {
    return (
      <Button size="sm" variant="ghost" className="mt-2" onClick={() => setState("loading")}>
        <Sparkles className="h-4 w-4" aria-hidden />
        {t("ask")}
      </Button>
    );
  }
  if (state === "none") return auto ? null : <p className="mt-3 text-sm text-muted-foreground">{t("none")}</p>;
  return (
    <div role="status" className="mt-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
      <p className="flex items-center gap-2 font-semibold text-primary">
        <Sparkles className={`h-4 w-4 ${active ? "animate-pulse" : ""}`} aria-hidden />
        {active ? t("loading") : t("title")}
      </p>
      {typeof state === "object" ? (
        <>
          <p className="mt-1.5 whitespace-pre-line leading-relaxed">{state.text}</p>
          <p className="mt-2 text-xs text-muted-foreground">{t("careful")}</p>
        </>
      ) : null}
    </div>
  );
}
