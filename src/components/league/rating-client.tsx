"use client";

import { useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Flame, Send, X } from "lucide-react";
import { pointsWord } from "@/components/league/texts";
import { useLeagueText } from "@/components/league/use-league-text";
import { EmblemView } from "@/components/profile/emblem-maker";
import { Scene } from "@/components/scene/scene";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useRouter } from "@/i18n/navigation";
import { POINTS } from "@/lib/league";
import { cn } from "@/lib/utils";
import type { Rating, RatingRow } from "@/services/league-service";

const TABS = ["everyone", "friends"] as const;
type Tab = (typeof TABS)[number];

/** The three best stand on bars that rise like the ones in the logo. */
function Podium({ rows }: { rows: RatingRow[] }) {
  const locale = useLocale();
  const steps = [
    { row: rows[1], height: "h-20", bar: 1 },
    { row: rows[0], height: "h-28", bar: 2 },
    { row: rows[2], height: "h-14", bar: 0 },
  ];
  return (
    <ol className="relative mx-auto grid w-full max-w-lg grid-cols-3 items-end gap-3">
      {steps.map(({ row, height, bar }) =>
        row ? (
          <li key={row.id} className="flex min-w-0 flex-col items-center text-center">
            <EmblemView emblem={row.emblem} size={160} className={bar === 2 ? "h-20 w-20" : "h-16 w-16"} />
            <span className="mt-2 w-full truncate font-semibold">{row.name}</span>
            <span className="text-sm tabular-nums text-white/85">
              {row.points} {pointsWord(locale, row.points)}
            </span>
            <span
              className={cn(
                "profile-bar mt-3 flex w-full items-start justify-center rounded-t-2xl pt-2 font-loud text-2xl font-bold",
                height,
                bar === 2 ? "bg-accent text-accent-foreground" : "bg-white/20 text-white",
              )}
              style={{ "--bar": bar * 2 } as React.CSSProperties}
            >
              {row.place}
            </span>
          </li>
        ) : (
          <li key={bar} aria-hidden>
            <span className={cn("block rounded-t-2xl bg-white/10", height)} />
          </li>
        ),
      )}
    </ol>
  );
}

export function RatingClient({
  rating,
  days,
  link,
  isAdmin,
  initialTab,
}: {
  rating: Rating;
  days: number;
  link: string;
  isAdmin: boolean;
  initialTab: Tab;
}) {
  const t = useLeagueText();
  const locale = useLocale();
  const router = useRouter();
  const { member } = rating;
  const [tab, setTab] = useState<Tab>(initialTab);
  const [name, setName] = useState(member.name);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<"saved" | "badName" | "failed" | null>(null);
  const [copied, setCopied] = useState(false);
  const [asking, setAsking] = useState<string | null>(null);
  const form = useRef<HTMLElement>(null);

  const rows = rating[tab];
  const mine = rating.everyone.find((row) => row.me);
  const top = rating.everyone.filter((row) => row.points > 0).slice(0, 3);
  const playing = member.joined && !member.hidden;

  async function send(url: string, method: string, body?: unknown) {
    setBusy(true);
    setNote(null);
    const response = await fetch(url, {
      method,
      ...(body ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {}),
    }).catch(() => null);
    setBusy(false);
    if (response?.ok) router.refresh();
    else setNote(response?.status === 400 ? "badName" : "failed");
    return Boolean(response?.ok);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (await send("/api/league", "PATCH", { name, joined: true })) setNote("saved");
  }

  async function share() {
    const data = { title: "SpeakUp", text: t("shareText"), url: link };
    try {
      if (navigator.share) return await navigator.share(data);
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // The person closed the window, or the browser does not allow copying: the link is on the page.
    }
  }

  const remove = async (row: RatingRow) => {
    setAsking(null);
    await send(tab === "friends" ? `/api/league/friends?id=${row.id}` : `/api/league?id=${row.id}`, "DELETE");
  };

  return (
    <div className="space-y-8">
      <header className="speakup-hero-panel relative overflow-hidden rounded-3xl px-5 pt-7 text-white sm:px-8">
        <Scene name="night" />
        <div className="relative flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
          <div className="max-w-xl">
            <h1 className="font-loud text-2xl font-bold sm:text-3xl">{t("title")}</h1>
            <p className="mt-3 text-white/90">{t("lead")}</p>
          </div>
          <dl className="flex gap-8">
            {mine ? (
              <div className="flex flex-col-reverse justify-end">
                <dt className="text-sm text-white/85">{t("myPlace")}</dt>
                <dd className="font-loud text-3xl font-bold tabular-nums">{mine.place}</dd>
              </div>
            ) : null}
            <div className="flex flex-col-reverse justify-end">
              <dt className="text-sm text-white/85">{t("daysLeft")}</dt>
              <dd className="font-loud text-3xl font-bold tabular-nums">{days}</dd>
            </div>
          </dl>
        </div>
        <div className="relative mt-8">
          {top.length ? (
            <Podium rows={top} />
          ) : (
            <div className="flex flex-wrap items-center gap-4 pb-8">
              <p className="max-w-md font-medium">{t("empty")}</p>
              <Button asChild variant="accent">
                <Link href="/study">{t("study")}</Link>
              </Button>
            </div>
          )}
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-6">
          {!playing ? (
            <section ref={form} className="rounded-3xl bg-card p-5 ring-1 ring-border sm:p-6">
              <h2 className="font-display text-xl font-bold">{t("joinTitle")}</h2>
              <p className="mt-2 text-muted-foreground">{t(member.hidden ? "hiddenNote" : "joinText")}</p>
              {member.hidden ? null : (
                <form onSubmit={save} noValidate className="mt-5 flex flex-wrap items-start gap-3">
                  <div className="min-w-0 flex-1 basis-60">
                    <Input
                      id="league-name"
                      label={t("name")}
                      hint={t("nameHint")}
                      error={note === "badName" ? t("badName") : undefined}
                      value={name}
                      maxLength={20}
                      autoComplete="off"
                      onChange={(event) => setName(event.target.value)}
                    />
                  </div>
                  <Button type="submit" loading={busy} className="sm:mt-6.5">
                    {t("join")}
                  </Button>
                </form>
              )}
            </section>
          ) : null}

          <section>
            <div className="grid max-w-xs grid-cols-2 gap-1 rounded-full bg-muted p-1">
              {TABS.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={tab === item}
                  onClick={() => {
                    setTab(item);
                    setAsking(null);
                  }}
                  className={cn(
                    "h-10 rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    tab === item ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t(item)}
                </button>
              ))}
            </div>
            {tab === "friends" && rows.length < 2 ? (
              <p className="mt-5 text-muted-foreground">{t("noFriends")}</p>
            ) : null}
            <ol className="mt-4 divide-y divide-border">
              {rows.map((row) => (
                <li
                  key={row.id}
                  className={cn(
                    "flex items-center gap-3 py-3 sm:gap-4",
                    row.me && "rounded-2xl bg-primary/8 px-3 sm:-mx-3",
                  )}
                >
                  <span className="w-7 shrink-0 text-center font-display text-lg font-bold tabular-nums text-muted-foreground">
                    {row.place}
                  </span>
                  <EmblemView emblem={row.emblem} size={96} className="h-11 w-11 shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">
                      {row.name}
                      {row.me ? <span className="font-normal text-muted-foreground"> ({t("you")})</span> : null}
                    </span>
                    {row.streak > 1 ? (
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Flame className="h-3.5 w-3.5 text-accent" aria-hidden />
                        <span className="sr-only">{t("streak")}</span>
                        {row.streak}
                      </span>
                    ) : null}
                  </span>
                  {asking === row.id ? (
                    <span className="flex items-center gap-2 text-sm">
                      {t("sure")}
                      <Button size="sm" variant="danger" onClick={() => void remove(row)}>
                        {t("yes")}
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setAsking(null)}>
                        {t("no")}
                      </Button>
                    </span>
                  ) : (
                    <>
                      <span className="shrink-0 text-right">
                        <span className="font-display text-lg font-bold tabular-nums">{row.points}</span>{" "}
                        <span className="text-sm text-muted-foreground">{pointsWord(locale, row.points)}</span>
                      </span>
                      {!row.me && (tab === "friends" || isAdmin) ? (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => setAsking(row.id)}
                          aria-label={`${t(tab === "friends" ? "remove" : "hide")}: ${row.name}`}
                          title={t(tab === "friends" ? "remove" : "hide")}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          <X className="h-4 w-4" aria-hidden />
                        </button>
                      ) : null}
                    </>
                  )}
                </li>
              ))}
            </ol>
            <p role="alert" className="mt-3 text-sm text-danger">
              {note === "failed" ? t("failed") : ""}
            </p>
          </section>

          {playing ? (
            <details className="rounded-2xl bg-card p-4 ring-1 ring-border">
              <summary className="cursor-pointer font-semibold">{t("settings")}</summary>
              <form onSubmit={save} noValidate className="mt-4 space-y-4">
                <Input
                  id="league-name"
                  label={t("name")}
                  hint={t("nameHint")}
                  error={note === "badName" ? t("badName") : undefined}
                  value={name}
                  maxLength={20}
                  autoComplete="off"
                  onChange={(event) => setName(event.target.value)}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <Button type="submit" size="sm" loading={busy}>
                    {t("save")}
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link href="/profile">{t("emblem")}</Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={busy}
                    onClick={() => void send("/api/league", "PATCH", { joined: false })}
                  >
                    {t("leave")}
                  </Button>
                  <span role="status" className="text-sm font-medium text-success">
                    {note === "saved" ? t("saved") : ""}
                  </span>
                </div>
              </form>
            </details>
          ) : null}
        </div>

        <aside className="space-y-10">
          <section>
            <h2 className="font-display text-xl font-bold">{t("inviteTitle")}</h2>
            <p className="mt-2 text-muted-foreground">{t("inviteText")}</p>
            <p className="mt-4 select-all break-all rounded-xl bg-muted px-3 py-2.5 text-sm">
              {link.replace("https://", "")}
            </p>
            <Button className="mt-3" onClick={() => void share()}>
              <Send className="h-4 w-4" aria-hidden />
              {t("share")}
            </Button>
            <p role="status" className="mt-2 text-sm font-medium text-success">
              {copied ? t("copied") : ""}
            </p>
          </section>

          {rating.winners.length ? (
            <section>
              <h2 className="font-display text-xl font-bold">{t("winners")}</h2>
              <ol className="mt-3 space-y-3">
                {rating.winners.map((row) => (
                  <li key={row.id} className="flex items-center gap-3">
                    <EmblemView emblem={row.emblem} size={88} className="h-10 w-10 shrink-0" />
                    <span className="min-w-0 flex-1 truncate font-semibold">{row.name}</span>
                    <span className="text-sm tabular-nums text-muted-foreground">
                      {row.points} {pointsWord(locale, row.points)}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section>
            <h2 className="font-display text-xl font-bold">{t("how")}</h2>
            <dl className="mt-3 divide-y divide-border">
              {(
                [
                  ["how2", "test_passed"],
                  ["how1", "study_completed"],
                  ["how3", "writing_checked"],
                  ["how4", "practice_completed"],
                  ["how5", "word_learned"],
                ] as const
              ).map(([label, type]) => (
                <div key={label} className="flex justify-between gap-4 py-2.5">
                  <dt>{t(label)}</dt>
                  <dd className="font-bold tabular-nums text-primary">+{POINTS[type]!.points}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-sm text-muted-foreground">{t("howNote")}</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
