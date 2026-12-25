"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Bell, Menu, Search, UserRound } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { Logo } from "@/components/ui/logo";
import { SearchBar } from "@/components/ui/search-bar";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { Sidebar } from "@/components/layout/sidebar";
import { cn } from "@/lib/utils";
import { useUi } from "@/i18n/ui";

export function AppTopBar() {
  const u = useUi();
  const router = useRouter();
  const search = (query: string) => {
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
  };
  const t = useTranslations("nav");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "glass-header sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b px-4 transition-shadow md:px-6",
          scrolled ? "border-border shadow-[var(--shadow)]" : "border-border/60",
        )}
      >
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label={u("Open sidebar")}
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <Logo className="lg:hidden" />
          <nav className="ml-2 hidden items-center gap-1 xl:flex" aria-label={u("Quick links")}>
            {[
              { href: "/dashboard", label: u("Home") },
              { href: "/courses", label: u("Learn") },
              { href: "/vocabulary", label: u("Vocabulary") },
              { href: "/reading", label: u("Reading") },
              { href: "/listening", label: u("Listening") },
              { href: "/speaking", label: u("Speaking") },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden max-w-md flex-1 md:block">
          <SearchBar placeholder={t("searchPlaceholder")} onSubmit={search} />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={t("search")}
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <Search className="h-5 w-5" />
          </Button>
          <Button asChild variant="ghost" size="icon">
            <Link href="/today" aria-label={u("New today")}>
              <Bell className="h-5 w-5" />
            </Link>
          </Button>
          <LanguageSwitcher compact className="hidden sm:inline-flex" />
          <ThemeSwitcher className="hidden sm:inline-flex" />
          <Button asChild variant="outline" size="icon" className="rounded-full">
            <Link href="/profile" aria-label={t("profile")}>
              <UserRound className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      {searchOpen ? (
        <div className="border-b border-border bg-background px-4 py-3 md:hidden">
          <SearchBar placeholder={t("searchPlaceholder")} onSubmit={search} />
        </div>
      ) : null}

      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          sidebarOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <button
          type="button"
          className={cn(
            "absolute inset-0 bg-black/50 transition-opacity",
            sidebarOpen ? "opacity-100" : "opacity-0",
          )}
          aria-label={u("Close sidebar")}
          onClick={() => setSidebarOpen(false)}
        />
        <div
          className={cn(
            "absolute inset-y-0 left-0 transition-transform duration-200",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <Sidebar onNavigate={() => setSidebarOpen(false)} />
        </div>
      </div>
    </>
  );
}
