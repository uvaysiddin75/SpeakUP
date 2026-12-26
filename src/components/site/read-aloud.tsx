"use client";

import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUi } from "@/i18n/ui";

/** Reads an English text with the device's own voice. */
export function ReadAloud({ text }: { text: string }) {
  const u = useUi();
  return (
    <Button
      variant="outline"
      size="icon"
      className="shrink-0"
      aria-label={u("Listen")}
      onClick={() => {
        if (!window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "en-GB";
        utterance.rate = 0.85;
        window.speechSynthesis.speak(utterance);
      }}
    >
      <Volume2 className="h-5 w-5" aria-hidden />
    </Button>
  );
}
