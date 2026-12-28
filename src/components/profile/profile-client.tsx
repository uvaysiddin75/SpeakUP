"use client";

import { useCallback, useRef, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useLocale } from "next-intl";
import { Camera, ImagePlus, LogOut, MapPin, Phone, Send, Settings, Target, Trash2 } from "lucide-react";
import { Avatar } from "@/components/profile/avatar";
import { EmblemMaker } from "@/components/profile/emblem-maker";
import { ProfileForm } from "@/components/profile/profile-form";
import { pick, SCENE_NAMES, T } from "@/components/profile/texts";
import { Scene } from "@/components/scene/scene";
import { SCENES } from "@/components/scene/scenes";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Link, useRouter } from "@/i18n/navigation";
import { formatDate } from "@/lib/format";
import { cropPhoto, sendPhoto } from "@/lib/picture";
import { PHOTO_LIMIT, type Cover, type PhotoKind, type Profile } from "@/lib/profile";
import { cn } from "@/lib/utils";

const TABS = ["stats", "info"] as const;
type Tab = (typeof TABS)[number];
const PARTS = ["name", "photo", "city", "phone", "telegram", "goal", "about"] as const;

function CoverView({ profile, className }: { profile: Pick<Profile, "cover" | "coverPhoto">; className?: string }) {
  return profile.cover === "photo" && profile.coverPhoto ? (
    // Needs the sign-in cookie, so next/image cannot fetch it.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={profile.coverPhoto} alt="" className={cn("absolute inset-0 h-full w-full object-cover", className)} />
  ) : (
    <Scene name={profile.cover === "photo" ? "suzani" : profile.cover} className={className} />
  );
}

/** A ring around the photo: one piece for each filled part of the profile. */
function Ring({ filled }: { filled: readonly boolean[] }) {
  const step = 360 / filled.length;
  return (
    <svg
      viewBox="0 0 100 100"
      className="absolute -inset-2.5 h-[calc(100%+1.25rem)] w-[calc(100%+1.25rem)]"
      aria-hidden
    >
      {filled.map((done, index) => (
        <circle
          key={index}
          cx="50"
          cy="50"
          r="47.5"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength={360}
          strokeDasharray={`${step - 10} ${360 - step + 10}`}
          transform={`rotate(${index * step - 90 + 5} 50 50)`}
          className={done ? "stroke-accent" : "stroke-border"}
        />
      ))}
    </svg>
  );
}

export function ProfileClient({
  profile,
  email,
  level,
  streak,
  children,
}: {
  profile: Profile;
  email: string | null;
  level: string;
  streak: number;
  /** The statistics, made on the server */
  children: React.ReactNode;
}) {
  const locale = useLocale();
  const t = (key: keyof typeof T) => pick(locale, T[key]);
  const router = useRouter();
  const { update } = useSession();
  const [tab, setTab] = useState<Tab>("stats");
  const [open, setOpen] = useState<PhotoKind | null>(null);
  const [photoTab, setPhotoTab] = useState<"photo" | "emblem">("photo");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<"failed" | "badPhoto" | null>(null);
  const [cover, setCover] = useState<Cover | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(null), []);

  const shown = { cover: cover ?? profile.cover, coverPhoto: profile.coverPhoto };
  const filled = PARTS.map((part) => Boolean(part === "photo" ? profile.image : profile[part]));
  const missing = PARTS.filter((_, index) => !filled[index]);

  const refresh = async () => {
    router.refresh();
    await update();
  };
  const show = (kind: PhotoKind) => {
    setError(null);
    setOpen(kind);
  };
  const openTab = (next: Tab) => {
    setTab(next);
    tabs.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  };

  async function run(kind: PhotoKind, work: () => Promise<boolean>) {
    setBusy(true);
    setError(null);
    const done = await work().catch(() => false);
    if (done) {
      if (kind === "cover") setCover(null);
      await refresh();
      setOpen(null);
    } else setError((old) => old ?? "failed");
    setBusy(false);
  }

  const upload = (kind: PhotoKind) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    void run(kind, async () => {
      const [width, height] = kind === "avatar" ? [384, 384] : [1600, 500];
      const picture = await cropPhoto(file, width, height, PHOTO_LIMIT[kind]);
      if (!picture) {
        setError("badPhoto");
        return false;
      }
      return sendPhoto(kind, picture);
    });
  };

  const remove = (kind: PhotoKind) =>
    run(kind, async () => (await fetch(`/api/profile/photo?kind=${kind}`, { method: "DELETE" })).ok);

  async function chooseCover(next: Cover) {
    const before = shown.cover;
    setCover(next);
    setError(null);
    const response = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cover: next }),
    }).catch(() => null);
    if (response?.ok) router.refresh();
    else {
      setCover(before);
      setError("failed");
    }
  }

  const fileButton = (kind: PhotoKind) => (
    <label
      className={cn(
        "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover",
        "has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-card",
        busy && "pointer-events-none opacity-50",
      )}
    >
      <ImagePlus className="h-4 w-4" aria-hidden />
      {t("upload")}
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        disabled={busy}
        onChange={upload(kind)}
      />
    </label>
  );
  const problem = error ? (
    <p role="alert" className="text-sm text-danger">
      {t(error)}
    </p>
  ) : null;

  const facts = [
    { icon: MapPin, text: profile.city },
    { icon: Phone, text: profile.phone },
    { icon: Send, text: profile.telegram && `@${profile.telegram}` },
    { icon: Target, text: profile.goal },
  ].filter((fact) => fact.text);

  return (
    <div className="space-y-8">
      <header>
        <div className="speakup-hero-panel relative h-44 overflow-hidden rounded-3xl sm:h-60">
          <CoverView profile={shown} />
          <button
            type="button"
            onClick={() => show("cover")}
            className="absolute right-3 top-3 inline-flex h-10 items-center gap-2 rounded-full bg-black/55 px-4 text-sm font-semibold text-white transition-colors hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ImagePlus className="h-4 w-4" aria-hidden />
            {t("changeCover")}
          </button>
        </div>

        <div className="px-3 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <div className="relative -mt-14 h-28 w-28 rounded-full bg-background ring-[14px] ring-background sm:-mt-16 sm:h-32 sm:w-32">
              <Ring filled={filled} />
              <Avatar src={profile.image} name={profile.name} className="h-full w-full text-4xl" />
              <button
                type="button"
                onClick={() => show("avatar")}
                aria-label={t("changePhoto")}
                title={t("changePhoto")}
                className="absolute -bottom-1 -right-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-background bg-accent text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Camera className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <div className="flex gap-2 pt-4">
              <Button variant="outline" size="sm" onClick={() => openTab("info")}>
                {t("edit")}
              </Button>
              <Button asChild variant="outline" size="icon">
                <Link href="/settings" aria-label={t("settings")} title={t("settings")}>
                  <Settings className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <h1 className="break-words font-loud text-2xl font-bold leading-tight sm:text-3xl">
                {profile.name || email}
              </h1>
              {profile.about ? (
                <p className="mt-3 max-w-2xl whitespace-pre-line break-words leading-relaxed">{profile.about}</p>
              ) : null}
              {facts.length ? (
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {facts.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex min-w-0 items-center gap-2">
                      <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                      <span className="min-w-0 break-words">{text}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              <p className="mt-4 text-sm text-muted-foreground">
                {t("filled")} {filled.filter(Boolean).length}/{PARTS.length}.{" "}
                {missing.length ? (
                  <>
                    {t("add")}{" "}
                    {missing.map((part, index) => (
                      <span key={part}>
                        {index ? ", " : ""}
                        <button
                          type="button"
                          className="font-medium text-primary underline-offset-2 hover:underline"
                          onClick={() => (part === "photo" ? show("avatar") : openTab("info"))}
                        >
                          {part === "telegram" ? t(part) : t(part).toLowerCase()}
                        </button>
                      </span>
                    ))}
                  </>
                ) : null}
              </p>
            </div>
            <dl className="flex flex-wrap gap-x-8 gap-y-4 lg:justify-end">
              {[
                [t("level"), level],
                [t("streak"), streak],
                [t("since"), formatDate(profile.since, locale)],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="font-display text-xl font-bold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      <div
        ref={tabs}
        role="tablist"
        aria-label={t("tabStats")}
        className="flex scroll-mt-20 gap-6 border-b border-border px-3 sm:px-8"
      >
        {TABS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            id={`tab-${item}`}
            aria-selected={tab === item}
            aria-controls={`panel-${item}`}
            tabIndex={tab === item ? 0 : -1}
            onClick={() => setTab(item)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              const next = TABS[1 - TABS.indexOf(item)]!;
              setTab(next);
              document.getElementById(`tab-${next}`)?.focus();
            }}
            className={cn(
              "-mb-px border-b-[3px] py-3 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              tab === item
                ? "border-accent text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {t(item === "stats" ? "tabStats" : "tabInfo")}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="panel-stats"
        aria-labelledby="tab-stats"
        hidden={tab !== "stats"}
        className="px-3 sm:px-8"
      >
        {children}
      </div>
      <div
        role="tabpanel"
        id="panel-info"
        aria-labelledby="tab-info"
        hidden={tab !== "info"}
        className="space-y-10 px-3 sm:px-8"
      >
        <ProfileForm profile={profile} email={email} onSaved={() => void refresh()} />
        <div className="border-t border-border pt-6">
          <Button variant="outline" onClick={() => signOut({ callbackUrl: "/" })}>
            <LogOut className="h-4 w-4" aria-hidden />
            {t("signOut")}
          </Button>
        </div>
      </div>

      <Modal
        open={open === "avatar"}
        onClose={close}
        title={t("photoTitle")}
        className="max-h-[92dvh] max-w-xl overflow-y-auto"
      >
        <div className="mb-5 grid grid-cols-2 gap-1 rounded-full bg-muted p-1">
          {(["photo", "emblem"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={photoTab === item}
              onClick={() => setPhotoTab(item)}
              className={cn(
                "h-10 rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                photoTab === item ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t(item)}
            </button>
          ))}
        </div>
        {photoTab === "photo" ? (
          <div className="flex flex-wrap items-center gap-6">
            <Avatar src={profile.image} name={profile.name} className="h-32 w-32 text-4xl" />
            <div className="min-w-0 flex-1 basis-56 space-y-4">
              <p className="text-sm text-muted-foreground">{t("photoHint")}</p>
              <div className="flex flex-wrap gap-2">
                {fileButton("avatar")}
                {profile.image?.startsWith("/api/profile/") ? (
                  <Button variant="ghost" onClick={() => void remove("avatar")} disabled={busy}>
                    <Trash2 className="h-4 w-4" aria-hidden />
                    {t("removePhoto")}
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        ) : (
          <EmblemMaker
            name={profile.name}
            busy={busy}
            onUse={(picture, emblem) =>
              void run("avatar", async () => {
                const response = await fetch("/api/profile", {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ emblem }),
                });
                return response.ok && sendPhoto("avatar", picture);
              })
            }
          />
        )}
        <div className="mt-4">{problem}</div>
      </Modal>

      <Modal
        open={open === "cover"}
        onClose={close}
        title={t("coverTitle")}
        className="max-h-[92dvh] max-w-2xl overflow-y-auto"
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[...SCENES, ...(profile.coverPhoto ? (["photo"] as const) : [])].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={shown.cover === name}
              onClick={() => void chooseCover(name)}
              className={cn(
                "relative h-24 overflow-hidden rounded-2xl text-left ring-offset-2 ring-offset-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-28",
                shown.cover === name && "ring-2 ring-primary",
              )}
            >
              <CoverView profile={{ cover: name, coverPhoto: profile.coverPhoto }} />
              <span className="absolute inset-x-0 bottom-0 bg-black/55 px-3 py-1.5 text-sm font-semibold text-white">
                {name === "photo" ? t("myCover") : pick(locale, SCENE_NAMES[name]!)}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {fileButton("cover")}
          {profile.coverPhoto ? (
            <Button variant="ghost" onClick={() => void remove("cover")} disabled={busy}>
              <Trash2 className="h-4 w-4" aria-hidden />
              {t("removePhoto")}
            </Button>
          ) : null}
          <Button variant="outline" className="ml-auto" onClick={close}>
            {t("close")}
          </Button>
        </div>
        <div className="mt-3">{problem}</div>
      </Modal>
    </div>
  );
}
