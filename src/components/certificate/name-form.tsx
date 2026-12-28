"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { T } from "@/components/certificate/texts";
import { pick } from "@/components/profile/texts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "@/i18n/navigation";

/** Asks for the name and makes the certificate, or corrects the name on it. */
export function CertificateNameForm({
  subject,
  name: initial,
  fix = false,
  onSaved,
}: {
  subject: string;
  name: string;
  fix?: boolean;
  onSaved?: () => void;
}) {
  const locale = useLocale();
  const t = (key: keyof typeof T) => pick(locale, T[key]);
  const router = useRouter();
  const [name, setName] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<"badName" | "failed" | null>(null);

  async function send(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const response = await fetch("/api/certificates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, name }),
    }).catch(() => null);
    if (response?.ok) {
      const { code } = (await response.json()) as { code: string };
      router.push(`/certificate/${code}`);
      router.refresh();
      onSaved?.();
      if (fix) setBusy(false);
      return;
    }
    setError(response?.status === 400 ? "badName" : "failed");
    setBusy(false);
  }

  return (
    <form onSubmit={send} noValidate className="space-y-4">
      <Input
        id={`certificate-name-${subject}`}
        label={t("name")}
        hint={t("nameHint")}
        value={name}
        maxLength={60}
        placeholder={pick(locale, ["Aziza Karimova", "Азиза Каримова", "Aziza Karimova"])}
        autoComplete="name"
        error={error === "badName" ? t("badName") : undefined}
        onChange={(event) => setName(event.target.value)}
      />
      <Button type="submit" loading={busy}>
        {t(fix ? "save" : "get")}
      </Button>
      {error === "failed" ? (
        <p role="alert" className="text-sm text-danger">
          {t("failed")}
        </p>
      ) : null}
    </form>
  );
}
