import { BookMarked, BookOpenCheck, Headphones, Mic, PenLine, SpellCheck2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const features = [
  { key: "grammar", href: "/grammar", icon: SpellCheck2, wide: true },
  { key: "writing", href: "/writing", icon: PenLine, wide: true },
  { key: "vocabulary", href: "/vocabulary", icon: BookOpenCheck, wide: false },
  { key: "reading", href: "/reading", icon: BookMarked, wide: false },
  { key: "listening", href: "/listening", icon: Headphones, wide: false },
  { key: "speaking", href: "/speaking", icon: Mic, wide: false },
] as const;

export function FeaturesSection() {
  const t = useTranslations("home");
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="font-display text-3xl font-bold tracking-tight">{t("whyTitle")}</h2>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">{t("whySubtitle")}</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ key, href, icon: Icon, wide }) => (
          <li key={key} className={wide ? "sm:col-span-1 lg:col-span-2" : undefined}>
            <Link
              href={href}
              className={`flex h-full gap-4 rounded-lg p-5 transition-colors ${
                wide
                  ? "bg-secondary text-secondary-foreground hover:bg-[var(--secondary-edge)]"
                  : "border-2 border-border bg-card hover:border-primary"
              }`}
            >
              <Icon className={`mt-0.5 h-6 w-6 shrink-0 ${wide ? "" : "text-primary"}`} aria-hidden />
              <span>
                <span className="block text-lg font-bold">{t(`features.${key}.title`)}</span>
                <span className={`mt-1 block text-sm ${wide ? "" : "text-muted-foreground"}`}>
                  {t(`features.${key}.description`)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
