"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

/** Saves the learner's text, then shows a sample answer to compare with. */
export function WritingBox({
  slug,
  model,
  initialText = "",
}: {
  slug: string;
  model: string;
  initialText?: string;
}) {
  const t = useTranslations("book");
  const [text, setText] = useState(initialText);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">(
    initialText ? "saved" : "idle",
  );
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  async function save() {
    setState("saving");
    try {
      const response = await fetch("/api/writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, text }),
      });
      setState(response.ok ? "saved" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="space-y-3">
      <textarea
        aria-label={t("yourText")}
        className="min-h-36 w-full rounded-xl border border-border bg-card p-3 text-base"
        maxLength={3000}
        lang="en"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button disabled={words < 5 || state === "saving"} onClick={save}>
          {t("save")}
        </Button>
        <span className="text-sm text-muted-foreground">{t("words", { count: words })}</span>
      </div>
      {state === "error" ? (
        <p role="alert" className="text-sm text-danger">
          {t("saveError")}
        </p>
      ) : null}
      {state === "saved" ? (
        <div role="status" className="rounded-xl border border-success/40 bg-success/10 p-4">
          <p className="font-semibold">{t("compare")}</p>
          <p className="mt-1">{model}</p>
        </div>
      ) : null}
    </div>
  );
}
