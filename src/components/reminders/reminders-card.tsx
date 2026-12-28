"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { pick } from "@/components/profile/texts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Text } from "@/data/study/types";
import { cn } from "@/lib/utils";

const T = {
  title: ["Reminders by email", "Напоминания на почту", "Pochtaga eslatmalar"],
  text: [
    "One letter in the evening, after 7 pm Tashkent time, and only if you have not studied that day. If you stay away for 10 days, the letters stop by themselves.",
    "Одно письмо вечером, после 19:00 по Ташкенту, и только если вы в этот день ещё не занимались. Если вас нет 10 дней, письма прекратятся сами.",
    "Kechqurun, Toshkent vaqti bilan 19:00 dan keyin bitta xat, faqat o‘sha kuni hali shug‘ullanmagan bo‘lsangiz. 10 kun kirmasangiz, xatlar o‘zi to‘xtaydi.",
  ],
  toggle: ["Send me reminders", "Присылать напоминания", "Menga eslatma yuborilsin"],
  sent: [
    "Switched on. We have sent a letter to check; look in Spam too.",
    "Включено. Мы отправили проверочное письмо, посмотрите и в папке «Спам».",
    "Yoqildi. Tekshiruv xatini yubordik, «Spam» jildiga ham qarang.",
  ],
  noLetter: [
    "Switched on, but the check letter did not leave. We will try again in the evening.",
    "Включено, но проверочное письмо не ушло. Вечером попробуем ещё раз.",
    "Yoqildi, lekin tekshiruv xati ketmadi. Kechqurun yana urinib ko‘ramiz.",
  ],
  off: ["Switched off.", "Отключено.", "O‘chirildi."],
  failed: [
    "Not saved. Check the internet and press again.",
    "Не сохранилось. Проверьте интернет и нажмите ещё раз.",
    "Saqlanmadi. Internetni tekshirib, yana bosing.",
  ],
} satisfies Record<string, Text>;

export function RemindersCard({ initial, email }: { initial: boolean; email: string }) {
  const locale = useLocale();
  const [on, setOn] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<"sent" | "noLetter" | "off" | "failed" | null>(null);

  async function change() {
    const next = !on;
    setBusy(true);
    setNote(null);
    setOn(next);
    const response = await fetch("/api/reminders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ on: next, language: locale }),
    }).catch(() => null);
    if (response?.ok) {
      const { sent } = (await response.json()) as { sent?: boolean };
      setNote(next ? (sent ? "sent" : "noLetter") : "off");
    } else {
      setOn(!next);
      setNote("failed");
    }
    setBusy(false);
  }

  return (
    <Card className="md:col-span-2" id="reminders">
      <CardHeader>
        <CardTitle>{pick(locale, T.title)}</CardTitle>
        <CardDescription>{pick(locale, T.text)}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between gap-4">
          <span className="min-w-0">
            <span id="reminders-label" className="block font-medium">
              {pick(locale, T.toggle)}
            </span>
            <span className="block truncate text-sm text-muted-foreground">{email}</span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-labelledby="reminders-label"
            disabled={busy}
            onClick={() => void change()}
            className={cn(
              "relative h-8 w-14 shrink-0 rounded-full transition-colors duration-200",
              on ? "bg-primary" : "bg-muted-foreground/40",
            )}
          >
            <span
              className={cn(
                "absolute left-1 top-1 h-6 w-6 rounded-full bg-white transition-transform duration-200",
                on && "translate-x-6",
              )}
            />
          </button>
        </div>
        <p role="status" className={cn("mt-3 text-sm font-medium", note === "failed" ? "text-danger" : "text-success")}>
          {note ? pick(locale, T[note]) : ""}
        </p>
      </CardContent>
    </Card>
  );
}
