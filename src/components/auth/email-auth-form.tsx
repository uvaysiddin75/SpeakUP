"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Mode = "login" | "register" | "reset";

const ERRORS = ["wait", "too_many", "bad_code", "bad_login", "invalid"];

export function EmailAuthForm({ initialMode }: { initialMode: "login" | "register" }) {
  const t = useTranslations("account");
  const locale = useLocale();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [codeSent, setCodeSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  async function post(body: Record<string, string>) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale, ...body }),
      });
      if (response.ok) return true;
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      setError(t(`errors.${ERRORS.includes(data?.error ?? "") ? data!.error! : "server"}`));
    } catch {
      setError(t("errors.server"));
    } finally {
      setBusy(false);
    }
    return false;
  }

  async function sendCode() {
    if (mode !== "login" && (await post({ action: "send_code", purpose: mode }))) setCodeSent(true);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (mode !== "login" && !codeSent) return sendCode();
    const body: Record<string, string> = { action: mode, password };
    if (mode !== "login") body.code = code;
    if (mode === "register") body.name = name;
    // Full load: the session is read on the server.
    if (await post(body)) window.location.assign(`/${locale}/today`);
  }

  function change(next: Mode) {
    setMode(next);
    setCodeSent(false);
    setError("");
    setCode("");
    setPassword("");
  }

  const askPassword = mode !== "reset" || codeSent;

  return (
    <form onSubmit={submit} className="space-y-3">
      {mode === "reset" ? (
        <p className="text-sm text-muted-foreground">{t("resetHint")}</p>
      ) : null}
      {mode === "register" ? (
        <Input
          name="name"
          label={t("name")}
          autoComplete="name"
          required
          minLength={2}
          maxLength={40}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      ) : null}
      <Input
        name="email"
        type="email"
        label={t("email")}
        autoComplete="email"
        required
        readOnly={codeSent}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      {codeSent ? (
        <p role="status" className="rounded-xl bg-accent/25 p-3 text-sm leading-relaxed [overflow-wrap:anywhere]">
          {t(mode === "reset" ? "codeSentReset" : "codeSent", { email })}
        </p>
      ) : null}
      {codeSent ? (
        <Input
          name="code"
          label={t("code")}
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6}"
          maxLength={6}
          required
          autoFocus
          value={code}
          onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
        />
      ) : null}
      {askPassword ? (
        <Input
          name="password"
          type="password"
          label={mode === "reset" ? t("newPassword") : t("password")}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          required
          minLength={mode === "login" ? 1 : 8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      ) : null}
      {error ? (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
      <Button type="submit" className="w-full" disabled={busy} aria-busy={busy}>
        {busy ? (
          <span
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
            aria-hidden
          />
        ) : null}
        {mode === "login"
          ? t("login")
          : !codeSent
            ? t("sendCode")
            : mode === "register"
              ? t("register")
              : t("savePassword")}
      </Button>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
        {codeSent ? (
          <Button variant="ghost" size="sm" disabled={busy} onClick={sendCode}>
            {t("resend")}
          </Button>
        ) : null}
        {codeSent ? (
          <Button
            variant="ghost"
            size="sm"
            disabled={busy}
            onClick={() => {
              setCodeSent(false);
              setCode("");
              setError("");
            }}
          >
            {t("changeEmail")}
          </Button>
        ) : null}
        {mode === "login" ? (
          <Button variant="ghost" size="sm" onClick={() => change("reset")}>
            {t("forgot")}
          </Button>
        ) : null}
        {mode === "reset" ? (
          <Button variant="ghost" size="sm" onClick={() => change("login")}>
            {t("back")}
          </Button>
        ) : null}
      </div>
    </form>
  );
}
