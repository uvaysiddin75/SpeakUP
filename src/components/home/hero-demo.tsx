"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { PenDemo } from "@/components/home/pen-demo";
import { PythonExample } from "@/components/study/python-example";
import { SubjectMark } from "@/components/study/subject-mark";
import { Graph, PasswordMeter } from "@/components/study/widgets";
import { cn } from "@/lib/utils";

const GREETING = {
  en: 'for name in ["Aziza", "Timur"]:\n    print(f"Hello, {name}!")',
  ru: 'for name in ["Азиза", "Тимур"]:\n    print(f"Привет, {name}!")',
  uz: 'for name in ["Aziza", "Temur"]:\n    print(f"Salom, {name}!")',
};

const TABS = ["english", "python", "math", "security"] as const;
const NAMES = {
  en: { english: "English", python: "Python", math: "Maths", security: "Security" },
  ru: { english: "Английский", python: "Python", math: "Математика", security: "Защита" },
  uz: { english: "Ingliz tili", python: "Python", math: "Matematika", security: "Himoya" },
};

/** Pieces of the real lessons: nothing here is a picture. */
export function HeroDemo() {
  const t = useTranslations("home");
  const locale = useLocale() as keyof typeof NAMES;
  const [tab, setTab] = useState<(typeof TABS)[number]>("english");

  return (
    <div className="min-w-0 rounded-3xl bg-background p-3 text-foreground sm:p-4">
      <div role="tablist" aria-label={t("demoTitle")} className="grid grid-cols-4 gap-1.5">
        {TABS.map((name) => (
          <button
            key={name}
            type="button"
            role="tab"
            id={`demo-${name}`}
            aria-selected={tab === name}
            aria-controls="demo-panel"
            data-subject={name}
            onClick={() => setTab(name)}
            className={cn(
              "flex min-w-0 flex-col items-center gap-1 rounded-2xl px-0.5 py-2 text-[0.66rem] font-semibold tracking-tight transition-colors sm:text-sm",
              tab === name ? "bg-primary/12 text-primary" : "text-muted-foreground hover:bg-muted",
            )}
          >
            <SubjectMark subject={name} className="h-8 w-8 bg-transparent" />
            <span className="w-full truncate text-center">{NAMES[locale][name]}</span>
          </button>
        ))}
      </div>
      <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-${tab}`} data-subject={tab} className="mt-3 min-h-[23rem] sm:min-h-[22rem]">
        {tab === "english" ? <PenDemo /> : null}
        {tab === "python" ? <PythonExample code={GREETING[locale]} /> : null}
        {tab === "math" ? <Graph kind="parabola" /> : null}
        {tab === "security" ? <PasswordMeter initial="aziza2009" /> : null}
      </div>
    </div>
  );
}
