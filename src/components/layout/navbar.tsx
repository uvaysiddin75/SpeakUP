"use client";

import { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { MARKETING_NAV, MORE_NAV } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/profile/avatar";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { Logo } from "@/components/ui/logo";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { SignOutButton } from "@/components/auth/google-sign-in-button";
import { useUi } from "@/i18n/ui";

export function Navbar() {
  const u = useUi();
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between gap-3 rounded-full border border-border bg-background/95 pl-4 pr-3 shadow-[0_12px_32px_-20px_rgb(31_13_39/0.7)] backdrop-blur">
        <Logo />

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {MARKETING_NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
          <MoreMenu key={pathname} />
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher compact />
          <ThemeSwitcher />
          {status === "authenticated" && session?.user ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard" className="max-w-44" aria-label={t("dashboard")} title={t("dashboard")}>
                  <Avatar src={session.user.image} name={session.user.name} className="h-7 w-7 text-[0.65rem]" />
                  <span className="hidden truncate 2xl:inline">{session.user.name || session.user.email}</span>
                </Link>
              </Button>
              <SignOutButton label={t("logout")} />
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">{t("login")}</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">{t("signUp")}</Link>
              </Button>
            </>
          )}
        </div>

        <Button
          variant="outline"
          size="icon"
          className="xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? u("Close menu") : u("Open menu")}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="mt-2 rounded-3xl border border-border bg-background px-4 py-4 shadow-[0_12px_32px_-20px_rgb(31_13_39/0.7)] xl:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {MARKETING_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 font-medium hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <nav className="mt-2 grid grid-cols-2 gap-x-2 border-t border-border pt-2" aria-label={t("more")}>
            {MORE_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
            <LanguageSwitcher />
            <ThemeSwitcher variant="select" />
            {status === "authenticated" && session?.user ? (
              <div className="grid grid-cols-2 gap-2">
                <Button asChild variant="outline">
                  <Link href="/dashboard" onClick={() => setOpen(false)}>
                    {session.user.name || "Dashboard"}
                  </Link>
                </Button>
                <SignOutButton label={t("logout")} />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button asChild variant="outline">
                  <Link href="/login" onClick={() => setOpen(false)}>
                    {t("login")}
                  </Link>
                </Button>
                <Button asChild>
                  <Link href="/register" onClick={() => setOpen(false)}>
                    {t("signUp")}
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}

/** The rest of the pages. Closes on Escape, on a click outside and after a choice. */
function MoreMenu() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const active = MORE_NAV.some((item) => pathname.startsWith(item.href));

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !box.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="more-menu"
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors",
          active || open ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground",
        )}
      >
        {t("more")}
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      {open ? (
        <div
          id="more-menu"
          className="absolute right-0 top-full mt-4 grid w-64 gap-0.5 rounded-2xl border border-border bg-card p-2 shadow-[0_12px_32px_-20px_rgb(31_13_39/0.7)]"
        >
          {MORE_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-muted",
                pathname.startsWith(item.href) && "text-primary",
              )}
            >
              {t(item.key)}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
