"use client";

import { useSession } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";
import {
  Award,
  BookMarked,
  BookOpen,
  ChartColumnIncreasing,
  ClipboardCheck,
  Gamepad2,
  Headphones,
  Info,
  Languages,
  LayoutDashboard,
  Library,
  Lock,
  Mic,
  Newspaper,
  PencilRuler,
  PenLine,
  Settings,
  Shield,
  Sun,
  Trophy,
  User,
  type LucideIcon,
} from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { SubjectMark } from "@/components/study/subject-mark";
import { APP_NAV } from "@/lib/constants";
import { LEVEL_META } from "@/lib/curriculum";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { useUi } from "@/i18n/ui";

const icons: Record<string, LucideIcon> = {
  LayoutDashboard,
  BookOpen,
  PencilRuler,
  Languages,
  BookMarked,
  Headphones,
  PenLine,
  Mic,
  ClipboardCheck,
  ChartColumnIncreasing,
  User,
  Settings,
  Shield,
};

/** Titles are repeated here so that the lessons themselves don't end up in the browser bundle. */
const SUBJECTS = [
  { slug: "html", title: ["HTML", "HTML", "HTML"] },
  { slug: "css", title: ["CSS", "CSS", "CSS"] },
  { slug: "js", title: ["JavaScript", "JavaScript", "JavaScript"] },
  { slug: "python", title: ["Python", "Python", "Python"] },
  { slug: "sql", title: ["Databases", "Базы данных", "Ma’lumotlar bazasi"] },
  { slug: "git", title: ["Git", "Git", "Git"] },
  { slug: "math", title: ["Mathematics", "Математика", "Matematika"] },
  { slug: "security", title: ["Cybersecurity", "Кибербезопасность", "Kiberxavfsizlik"] },
] as const;

const SITE_LINKS = [
  { href: "/rating", key: "rating", icon: Trophy },
  { href: "/certificates", key: "certificates", icon: Award },
  { href: "/library", key: "library", icon: Library },
  { href: "/news", key: "news", icon: Newspaper },
  { href: "/about", key: "about", icon: Info },
] as const;

const LEARN_LINKS = [
  { href: "/today", key: "today", icon: Sun },
  { href: "/courses", key: "courses", icon: BookOpen },
  { href: "/grammar", key: "grammar", icon: PencilRuler },
  { href: "/vocabulary", key: "vocabulary", icon: Languages },
  { href: "/reading", key: "reading", icon: BookMarked },
  { href: "/listening", key: "listening", icon: Headphones },
  { href: "/writing", key: "writing", icon: PenLine },
  { href: "/speaking", key: "speaking", icon: Mic },
] as const;

interface SidebarProps {
  className?: string;
  onNavigate?: () => void;
}

export function Sidebar({ className, onNavigate }: SidebarProps) {
  const u = useUi();
  const t = useTranslations("nav");
  const locale = useLocale();
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-full w-72 shrink-0 flex-col border-r border-white/10 bg-sidebar text-sidebar-foreground",
        className,
      )}
      aria-label={u("App sidebar")}
    >
      <div className="flex h-16 items-center border-b border-white/10 px-4">
        <Logo inverted />
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto p-3">
        <div className="space-y-1">
          <p className="px-3 pb-1 text-xs font-semibold text-white/55">
            {u("Overview")}
          </p>
          {APP_NAV.filter((item) =>
            item.href === "/admin"
              ? session?.user?.isAdmin
              : ["/dashboard", "/progress", "/tests", "/profile", "/settings"].includes(item.href),
          ).map((item) => {
            const Icon = icons[item.icon] ?? BookOpen;
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "bg-[var(--sidebar-active)] text-white shadow-[var(--shadow)]"
                    : "text-sidebar-foreground/70 hover:bg-white/8 hover:text-white",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                {t(item.key)}
              </Link>
            );
          })}
        </div>

        <div className="space-y-1">
          {SITE_LINKS.map(({ href, key, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                pathname.startsWith(href)
                  ? "bg-[var(--sidebar-active)] text-white"
                  : "text-sidebar-foreground/70 hover:bg-white/8 hover:text-white",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              {t(key)}
            </Link>
          ))}
        </div>

        <div className="space-y-1">
          <Link href="/study" onClick={onNavigate} className="block px-3 pb-1 text-xs font-semibold text-white/55 hover:text-white">
            {t("subjects")}
          </Link>
          {SUBJECTS.map(({ slug, title }) => {
            const href = `/study/${slug}`;
            return (
              <Link
                key={slug}
                href={href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all",
                  pathname.startsWith(href)
                    ? "bg-[var(--sidebar-active)] text-white"
                    : "text-sidebar-foreground/70 hover:bg-white/8 hover:text-white",
                )}
              >
                <SubjectMark subject={slug} className="-ml-1 h-6 w-6 bg-transparent text-current" />
                {title[locale === "ru" ? 1 : locale === "uz" ? 2 : 0]}
              </Link>
            );
          })}
        </div>

        <div className="space-y-1">
          <p className="px-3 pb-1 text-xs font-semibold text-white/55">
            {t("english")}
          </p>
          {/* Static page in public/play, so a plain anchor instead of the localized Link */}
          <a
            href={`/play/index.html?lang=${locale}`}
            onClick={onNavigate}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-all hover:bg-white/8 hover:text-white"
          >
            <Gamepad2 className="h-4 w-4 shrink-0" aria-hidden />
            {t("play")}
          </a>
          {LEARN_LINKS.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "bg-[var(--sidebar-active)] text-white shadow-[var(--shadow)]"
                    : "text-sidebar-foreground/70 hover:bg-white/8 hover:text-white",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                {t(item.key)}
              </Link>
            );
          })}
        </div>

        <div className="space-y-1">
          <p className="px-3 pb-1 text-xs font-semibold text-white/55">
            {u("Levels")}
          </p>
          {LEVEL_META.map((level, index) => {
            const href = `/courses/${level.slug}`;
            const active = pathname.startsWith(href);
            const locked = false;
            return (
              <Link
                key={level.code}
                href={href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-all",
                  active
                    ? "bg-white/15 text-white"
                    : "text-sidebar-foreground/65 hover:bg-white/8 hover:text-white",
                )}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-bold",
                      active ? "bg-primary text-white" : "bg-white/10",
                    )}
                  >
                    {level.code}
                  </span>
                  {u(level.name)}
                </span>
                {locked ? (
                  <Lock className="h-3.5 w-3.5 opacity-60" aria-label={u("Locked")} />
                ) : index === 0 ? (
                  <span className="text-[10px] text-success">→</span>
                ) : null}
              </Link>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
