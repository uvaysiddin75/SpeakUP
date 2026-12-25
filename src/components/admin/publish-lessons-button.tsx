"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function PublishLessonsButton() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function publish() {
    setBusy(true);
    setMessage("");
    try {
      const done: string[] = [];
      for (const [part, label] of [
        ["publish-a1", "A1 grammar"],
        ["publish-texts", "Reading, listening, speaking"],
      ]) {
        setMessage([...done, `${label}…`].join(" "));
        const response = await fetch(`/api/admin/${part}`, { method: "POST" });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
        done.push(`${label} ✓`);
        setMessage(done.join(" "));
      }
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
