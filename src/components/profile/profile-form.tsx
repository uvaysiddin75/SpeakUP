"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { Lock } from "lucide-react";
import { pick, T } from "@/components/profile/texts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Profile } from "@/lib/profile";

type LineField = "name" | "city" | "phone" | "telegram" | "goal";
type Field = LineField | "about";

export function ProfileForm({ profile, email, onSaved }: { profile: Profile; email: string | null; onSaved: () => void }) {
  const locale = useLocale();
  const t = (key: keyof typeof T) => pick(locale, T[key]);
  const [values, setValues] = useState<Record<Field, string>>({
    name: profile.name,
    about: profile.about,
    goal: profile.goal,
    city: profile.city,
    phone: profile.phone,
    telegram: profile.telegram && `@${profile.telegram}`,
  });
  const [state, setState] = useState<"idle" | "busy" | "saved" | "failed">("idle");
  const [wrong, setWrong] = useState<string | null>(null);

  const change = (field: Field) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((old) => ({ ...old, [field]: event.target.value }));
    setState("idle");
    if (wrong === field) setWrong(null);
  };

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setState("busy");
    setWrong(null);
    const response = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    }).catch(() => null);
    if (response?.ok) {
      setState("saved");
      onSaved();
      return;
    }
    const field = response?.status === 400 ? ((await response.json().catch(() => null)) as { field?: string } | null)?.field : null;
    setWrong(field ?? null);
    setState(field ? "idle" : "failed");
    if (field) document.getElementById(`profile-${field}`)?.focus();
  }

  const input = (field: LineField, extra: Partial<React.ComponentProps<typeof Input>>) => (
    <Input id={`profile-${field}`} label={t(field)} value={values[field]} onChange={change(field)} {...extra} />
  );

  return (
    <form onSubmit={save} noValidate className="max-w-3xl space-y-6">
      <p className="flex gap-3 text-sm text-muted-foreground">
        <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        {t("privateNote")}
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        {input("name", { autoComplete: "name", maxLength: 40, error: wrong === "name" ? t("badName") : undefined })}
        <Input id="profile-email" label={t("email")} value={email ?? ""} readOnly className="bg-muted text-muted-foreground" />
        {input("city", { autoComplete: "address-level2", maxLength: 60, hint: t("cityHint") })}
        {input("phone", {
          type: "tel",
          inputMode: "tel",
          autoComplete: "tel",
          maxLength: 30,
          placeholder: "+998 90 123 45 67",
          error: wrong === "phone" ? t("badPhone") : undefined,
        })}
        {input("telegram", {
          maxLength: 80,
          placeholder: "@username",
          autoCapitalize: "none",
          error: wrong === "telegram" ? t("badTelegram") : undefined,
        })}
        {input("goal", { maxLength: 120, placeholder: t("goalHint") })}
      </div>
      <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="profile-about">
        {t("about")}
        <textarea
          id="profile-about"
          value={values.about}
          onChange={change("about")}
          maxLength={300}
          rows={4}
          placeholder={t("aboutHint")}
          className="w-full rounded-xl border border-border bg-card px-3 py-2.5 text-base font-normal placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 sm:text-sm"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" loading={state === "busy"}>
          {t("save")}
        </Button>
        <p role="status" className={state === "failed" ? "text-sm text-danger" : "text-sm font-medium text-success"}>
          {state === "saved" ? t("saved") : state === "failed" ? t("failed") : ""}
        </p>
      </div>
    </form>
  );
}
