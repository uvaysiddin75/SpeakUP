"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function PublishLessonsButton({ units }: { units: { level: string; count: number }[] }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function publish() {
    setBusy(true);
    setMessage("");
    try {
      const steps = [
        ...units.flatMap(({ level, count }) =>
          Array.from({ length: count }, (_, unit) => `publish-grammar?level=${level}&unit=${unit}`),
        ),
        "publish-grammar",
        "publish-texts",
      ];
      for (const [index, step] of steps.entries()) {
        setMessage(`Step ${index + 1} of ${steps.length}…`);
        const response = await fetch(`/api/admin/${step}`, { method: "POST" });
        if (!response.ok) throw new Error(`Step ${step} failed`);
      }
      setMessage("All lessons are published ✓");
    } catch {
      setMessage("Not finished. It is safe to press the button again.");
    }
    setBusy(false);
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <Button loading={busy} onClick={publish}>
        Publish lessons
      </Button>
      {message ? (
        <p className="max-w-xs text-xs text-muted-foreground" role="status">
          {message}
        </p>
      ) : null}
    </div>
  );
}
