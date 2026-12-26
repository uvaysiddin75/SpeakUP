"use client";

import { useState, type CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SENTENCES = [
  { words: ["She", "work", "in", "a", "bank."], wrong: 1, fixed: "works", ru: "С he, she, it глагол получает s.", uz: "he, she, it bilan fe’lga s qo‘shiladi.", en: "With he, she and it the verb takes s." },
  { words: ["I", "am", "agree", "with", "you."], wrong: 1, fixed: "", ru: "Agree уже глагол, am перед ним не нужен.", uz: "agree o‘zi fe’l, oldiga am kerak emas.", en: "Agree is already a verb, so there is no am." },
  { words: ["How", "many", "money", "do", "you", "need?"], wrong: 1, fixed: "much", ru: "Money в английском не считают поштучно: how much.", uz: "money inglizchada sanalmaydi: how much.", en: "Money can't be counted: how much." },
];

/** The product in one gesture: find the mistake, and the red pen explains it. */
export function PenDemo() {
  const t = useTranslations("home");
  const locale = useLocale() as "en" | "ru" | "uz";
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const item = SENTENCES[index]!;
  const solved = picked === item.wrong;

  return (
    <div className="paper w-full rounded-lg border-2 border-border shadow-[0_6px_0_0_var(--hero-from)]" style={{ "--line": "3.5rem" } as CSSProperties}>
      <p className="text-base font-medium leading-[var(--line)] text-muted-foreground">{t("demoHint")}</p>
      <p lang="en" className="flex min-h-28 flex-wrap items-end gap-x-2.5 text-2xl font-medium text-foreground sm:text-3xl">
        {item.words.map((word, i) =>
          solved && i === item.wrong ? (
            <span key={`${index}-${i}`} className="pen-mark px-0.5 leading-[var(--line)]" style={item.fixed ? undefined : { backgroundPosition: "0 58%" }}>
              {word}
              <ins className="pen-note absolute bottom-[78%] left-1/2 -translate-x-1/2 text-3xl font-bold leading-none no-underline">
                {item.fixed}
              </ins>
            </span>
          ) : (
            <button
              key={`${index}-${i}`}
              type="button"
              disabled={solved}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-md px-0.5 leading-[var(--line)] transition-colors",
                !solved && "hover:text-primary",
                picked === i && !solved && "animate-shake text-muted-foreground",
              )}
            >
              {word}
            </button>
          ),
        )}
      </p>
      <div className="min-h-28 text-base leading-7" role="status">
        {solved ? (
          <div className="animate-fade-in flex flex-wrap items-center gap-x-5 gap-y-3 pt-4 text-foreground">
            <p className="min-w-52 flex-1">{item[locale] ?? item.en}</p>
            <Button
              variant="outline"
              onClick={() => {
                setIndex((index + 1) % SENTENCES.length);
                setPicked(null);
              }}
            >
              {t("demoNext")}
            </Button>
          </div>
        ) : picked !== null ? (
          <p className="pt-4 text-foreground">{t("demoWrong")}</p>
        ) : null}
      </div>
    </div>
  );
}
