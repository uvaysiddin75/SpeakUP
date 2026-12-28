"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useLocale } from "next-intl";
import { Smartphone, X } from "lucide-react";
import { pick } from "@/components/profile/texts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Text } from "@/data/study/types";

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const T = {
  title: ["SpeakUp as an app", "SpeakUp как приложение", "SpeakUp ilova sifatida"],
  text: [
    "An icon on your screen, and lessons open without the browser. Nothing is downloaded from a store.",
    "Значок на экране, и уроки открываются без браузера. Ничего скачивать из магазина не нужно.",
    "Ekranda belgi paydo bo‘ladi, darslar brauzersiz ochiladi. Do‘kondan hech narsa yuklash shart emas.",
  ],
  install: ["Install", "Установить", "O‘rnatish"],
  installed: [
    "The app is installed on this device.",
    "Приложение установлено на этом устройстве.",
    "Ilova shu qurilmaga o‘rnatilgan.",
  ],
  ios: [
    "On iPhone, open the site in Safari, press Share and choose Add to Home Screen.",
    "На iPhone откройте сайт в Safari, нажмите «Поделиться» и выберите «На экран “Домой”».",
    "iPhone’da saytni Safari’da oching, «Ulashish» tugmasini bosing va «Bosh ekranga qo‘shish»ni tanlang.",
  ],
  menu: [
    "Open the site in Chrome, press the three dots at the top and choose Install app or Add to Home screen.",
    "Откройте сайт в Chrome, нажмите три точки вверху и выберите «Установить приложение» или «Добавить на главный экран».",
    "Saytni Chrome’da oching, yuqoridagi uch nuqtani bosing va «Ilovani o‘rnatish» yoki «Bosh ekranga qo‘shish»ni tanlang.",
  ],
  close: ["Hide", "Скрыть", "Yashirish"],
} satisfies Record<string, Text>;

/** The browser offers installation once, early. It is kept here until a button asks for it. */
let offer: InstallEvent | null = null;
let installed = false;
const listeners = new Set<() => void>();
const changed = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

type State = "unknown" | "installed" | "offer" | "ios" | "menu";
function readState(): State {
  if (installed || window.matchMedia("(display-mode: standalone)").matches) return "installed";
  if (offer) return "offer";
  return /iPhone|iPad|iPod/.test(navigator.userAgent) ? "ios" : "menu";
}
const useInstall = () => useSyncExternalStore<State>(subscribe, readState, () => "unknown");

async function install() {
  if (!offer) return;
  await offer.prompt();
  const { outcome } = await offer.userChoice;
  installed = outcome === "accepted";
  offer = null;
  changed();
}

/** Belongs on every page: registers the worker and catches the browser's offer. */
export function AppSupport() {
  useEffect(() => {
    const keep = (event: Event) => {
      event.preventDefault();
      offer = event as InstallEvent;
      changed();
    };
    const done = () => {
      installed = true;
      offer = null;
      changed();
    };
    window.addEventListener("beforeinstallprompt", keep);
    window.addEventListener("appinstalled", done);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    return () => {
      window.removeEventListener("beforeinstallprompt", keep);
      window.removeEventListener("appinstalled", done);
    };
  }, []);
  return null;
}

/** For the settings page: always there, with steps for phones that have no button. */
export function InstallCard() {
  const locale = useLocale();
  const state = useInstall();
  return (
    <Card className="md:col-span-2" id="app">
      <CardHeader>
        <CardTitle>{pick(locale, T.title)}</CardTitle>
        <CardDescription>{pick(locale, T.text)}</CardDescription>
      </CardHeader>
      <CardContent>
        {state === "offer" ? (
          <Button onClick={() => void install()}>
            <Smartphone className="h-4 w-4" aria-hidden />
            {pick(locale, T.install)}
          </Button>
        ) : state === "unknown" ? null : (
          <p className="max-w-2xl font-medium">{pick(locale, T[state])}</p>
        )}
      </CardContent>
    </Card>
  );
}

const HIDDEN = "speakup-install-hidden";

/** For the learner's main page: only when the browser can install at once, until it is closed. */
export function InstallStrip() {
  const locale = useLocale();
  const state = useInstall();
  const [open, setOpen] = useState(true);
  const hidden = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem(HIDDEN) === "1";
      } catch {
        return false;
      }
    },
    () => true,
  );
  if (state !== "offer" || hidden || !open) return null;
  return (
    <section className="flex items-center gap-4 rounded-2xl bg-card p-4 ring-1 ring-border sm:p-5">
      <Smartphone className="hidden h-7 w-7 shrink-0 text-primary sm:block" aria-hidden />
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-lg font-bold">{pick(locale, T.title)}</h2>
        <p className="text-sm text-muted-foreground">{pick(locale, T.text)}</p>
        <Button size="sm" className="mt-3" onClick={() => void install()}>
          {pick(locale, T.install)}
        </Button>
      </div>
      <button
        type="button"
        aria-label={pick(locale, T.close)}
        className="flex h-10 w-10 shrink-0 items-center justify-center self-start rounded-full text-muted-foreground hover:bg-muted"
        onClick={() => {
          setOpen(false);
          try {
            localStorage.setItem(HIDDEN, "1");
          } catch {
            // Private mode: it stays closed until the page is opened again.
          }
        }}
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
    </section>
  );
}
