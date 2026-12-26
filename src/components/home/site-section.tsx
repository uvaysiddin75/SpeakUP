import { CircleHelp, Library, Newspaper, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const LINKS = [
  { key: "library", icon: Library },
  { key: "news", icon: Newspaper },
  { key: "why", icon: CircleHelp },
  { key: "about", icon: UserRound },
] as const;

export function SiteSection() {
  const t = useTranslations("home");
  const nav = useTranslations("nav");
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="font-display text-3xl font-bold tracking-tight">{t("moreTitle")}</h2>
      <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
        {LINKS.map(({ key, icon: Icon }) => (
          <li key={key} className="border-t border-border">
            <Link href={`/${key}`} className="group flex gap-4 py-6">
              <Icon className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden />
              <span>
                <span className="block text-lg font-bold group-hover:text-primary group-hover:underline">{nav(key)}</span>
                <span className="mt-1 block text-muted-foreground">{t(`more.${key}`)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
