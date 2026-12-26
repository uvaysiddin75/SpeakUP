import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/logo";
import { TELEGRAM_CHANNEL, TELEGRAM_PERSONAL } from "@/data/site/links";
import { COURSES, say } from "@/data/study";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const locale = useLocale();
  const year = new Date().getFullYear();

  const columns = [
    {
      title: t("subjects"),
      links: [
        { href: "/courses", text: nav("english") },
        ...COURSES.map((course) => ({ href: `/study/${course.slug}`, text: say(locale, course.title) })),
      ],
    },
    {
      title: t("quick"),
      links: (["placement", "library", "news", "grammar", "vocabulary", "writing", "tests", "dashboard"] as const).map(
        (key) => ({ href: `/${key}`, text: nav(key) }),
      ),
    },
    {
      title: t("about"),
      links: [
        ...(["why", "about", "faq", "terms", "privacy"] as const).map((key) => ({ href: `/${key}`, text: nav(key) })),
        { href: "/about#contacts", text: nav("contacts") },
      ],
    },
  ];
  const telegram = [
    { href: TELEGRAM_PERSONAL, text: t("write") },
    { href: TELEGRAM_CHANNEL, text: t("channel") },
    { href: TELEGRAM_PERSONAL, text: t("support") },
  ];

  return (
    <footer className="mt-auto border-t border-border bg-card print:hidden">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">{t("tagline")}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium lg:flex-col">
            {telegram.map(({ href, text }) => (
              <li key={text}>
                <a href={href} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-sm font-semibold">{column.title}</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              {column.links.map(({ href, text }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-foreground">
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
          {t("rights", { year })}
        </p>
      </div>
    </footer>
  );
}
