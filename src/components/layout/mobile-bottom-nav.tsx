"use client";

import { useLocale, useTranslations } from "next-intl";
import {
  BookOpen,
  Gamepad2,
  LayoutDashboard,
  Sun,
  User,
} from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useUi } from "@/i18n/ui";

const items = [
  { href: "/dashboard", key: "dashboard", icon: LayoutDashboard },
  { href: "/today", key: "today", icon: Sun },
  { href: "/study", key: "subjects", icon: BookOpen },
  { href: "/profile", key: "profile", icon: User },
] as const;

export function MobileBottomNav() {
  const u = useUi();
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur md:hidden"
      aria-label={u("Bottom navigation")}
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 gap-1 px-2 py-2">
        {items.map(({ href, key, icon: Icon }) => {
          const active =
            href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(href) || (href === "/study" && pathname.startsWith("/courses"));
          return (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl px-2 py-2 text-[11px] font-medium",
                  active ? "bg-primary/10 text-primary" : "text-muted-foreground",
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
                {t(key)}
              </Link>
            </li>
          );
        })}
        <li>
          <a
            href={`/play/index.html?lang=${locale}`}
            className="flex flex-col items-center gap-1 rounded-xl px-2 py-2 text-[11px] font-medium text-muted-foreground"
          >
            <Gamepad2 className="h-5 w-5" aria-hidden />
            {t("play")}
          </a>
        </li>
      </ul>
    </nav>
  );
}
