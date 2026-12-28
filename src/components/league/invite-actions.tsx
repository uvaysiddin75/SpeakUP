"use client";

import { useState } from "react";
import type { Emblem } from "@/components/profile/emblem";
import { EmblemView } from "@/components/profile/emblem-maker";
import { useLeagueText } from "@/components/league/use-league-text";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { INVITE_COOKIE } from "@/lib/league";

const remember = (code: string, days: number) => {
  document.cookie = `${INVITE_COOKIE}=${code}; path=/; max-age=${days * 86_400}; samesite=lax`;
};

function useAccept(code: string) {
  const t = useLeagueText();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<"gone" | "self" | "full" | "failed" | null>(null);

  async function accept() {
    setBusy(true);
    setError(null);
    const response = await fetch("/api/league/friends", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    }).catch(() => null);
    setBusy(false);
    if (response?.ok) {
      remember("", 0);
      router.push("/rating?tab=friends");
      router.refresh();
      return true;
    }
    const reason = ((await response?.json().catch(() => null)) as { error?: string } | null)?.error;
    setError(reason === "gone" || reason === "self" || reason === "full" ? reason : "failed");
    return false;
  }
  return { busy, accept, error: error ? t(error) : null };
}

/** The buttons on the page that opens from a friend's link. */
export function InviteActions({ code, signedIn }: { code: string; signedIn: boolean }) {
  const t = useLeagueText();
  const router = useRouter();
  const { busy, accept, error } = useAccept(code);
  const go = (href: "/register" | "/login") => {
    remember(code, 14);
    router.push(href);
  };
  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {signedIn ? (
          <Button size="lg" variant="accent" loading={busy} onClick={() => void accept()}>
            {t("accept")}
          </Button>
        ) : (
          <>
            <Button size="lg" variant="accent" onClick={() => go("/register")}>
              {t("register")}
            </Button>
            <Button size="lg" variant="outline" className="text-foreground" onClick={() => go("/login")}>
              {t("login")}
            </Button>
          </>
        )}
      </div>
      <p role="alert" className="mt-3 font-medium">
        {error}
      </p>
    </div>
  );
}

/** Reminds about the invitation after the friend has signed in. */
export function InviteBanner({ code, name, emblem }: { code: string; name: string; emblem: Emblem }) {
  const t = useLeagueText();
  const [open, setOpen] = useState(true);
  const { busy, accept, error } = useAccept(code);
  if (!open) return null;
  return (
    <section className="mb-6 flex flex-wrap items-center gap-4 rounded-3xl bg-accent p-4 text-accent-foreground sm:p-5">
      <EmblemView emblem={emblem} size={112} className="h-14 w-14 shrink-0" />
      <p className="min-w-0 flex-1 basis-52 font-semibold">
        {name} {t("invites")}
        {error ? (
          <span role="alert" className="mt-1 block text-sm">
            {error}
          </span>
        ) : null}
      </p>
      <div className="flex gap-2">
        <Button
          className="bg-accent-foreground text-white hover:bg-accent-foreground/85"
          loading={busy}
          onClick={() => void accept().then((done) => done && setOpen(false))}
        >
          {t("accept")}
        </Button>
        <Button
          variant="ghost"
          className="hover:bg-black/10"
          onClick={() => {
            remember("", 0);
            setOpen(false);
          }}
        >
          {t("later")}
        </Button>
      </div>
    </section>
  );
}
