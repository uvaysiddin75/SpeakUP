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
      const response = await fetch("/api/admin/publish-a1", { method: "POST" });
      const data = await response.json();
      setMessage(
        response.ok
          ? `Published ${data.lessons} lessons and ${data.questions} questions. Old tests hidden: ${data.hiddenTests}.`
          : data.error,
      );
    } catch {
      setMessage("No answer from the server. It is safe to try again.");
    }
    setBusy(false);
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <Button loading={busy} onClick={publish}>
        Publish A1 lessons
      </Button>
      {message ? (
        <p className="max-w-xs text-xs text-muted-foreground" role="status">
          {message}
        </p>
      ) : null}
    </div>
  );
}
