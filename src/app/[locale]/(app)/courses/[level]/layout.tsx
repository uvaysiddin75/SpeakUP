import { Hammer, Lock } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { getLevelAccess, LEVEL_UNLOCK_PERCENT } from "@/services/level-access";

/** Gives each level its own colors (see [data-level] in globals.css) and keeps closed levels closed. */
export default async function LevelLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; level: string }>;
}) {
  const { locale, level } = await params;
  setRequestLocale(locale);
  const access = (await getLevelAccess())[level];

  if (access && !access.ready) {
    const t = await getTranslations("levelLock");
    return (
      <div data-level={level} className="level-room mx-auto max-w-xl space-y-4 text-center">
        <Hammer className="mx-auto h-12 w-12 text-primary" aria-hidden />
        <h1 className="font-display text-3xl font-bold tracking-tight">
          {t("soonTitle", { level: level.toUpperCase() })}
        </h1>
        <p className="text-muted-foreground">{t("soonText")}</p>
        <Button asChild>
          <Link href="/today">{t("soonGo")}</Link>
        </Button>
      </div>
    );
  }

  if (access && !access.open) {
    const t = await getTranslations("levelLock");
    return (
      <div data-level={level} className="level-room mx-auto max-w-xl space-y-4 text-center">
        <Lock className="mx-auto h-12 w-12 text-primary" aria-hidden />
        <h1 className="font-display text-3xl font-bold tracking-tight">
          {t("title", { level: level.toUpperCase() })}
        </h1>
        <p className="text-muted-foreground">
          {t("text", { previous: access.previous ?? "A1", percent: LEVEL_UNLOCK_PERCENT })}
        </p>
        <Button asChild>
          <Link href={`/courses/${(access.previous ?? "A1").toLowerCase()}`}>
            {t("go", { previous: access.previous ?? "A1" })}
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div data-level={level} className="level-room">
      {children}
    </div>
  );
}
