import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { InstallCard } from "@/components/app/install";
import { RemindersCard } from "@/components/reminders/reminders-card";
import { translateUi } from "@/i18n/ui";
import { isEmailConfigured } from "@/lib/mailer";
import { getReminders } from "@/services/reminder-service";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { SignOutCard } from "@/components/settings/sign-out-card";
import { SoundSettingsPanel } from "@/components/settings/sound-settings-panel";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();
  const t = await getTranslations("pages.settings");
  const tTheme = await getTranslations("theme");
  const tLang = await getTranslations("language");
  const tSound = await getTranslations("sound");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">{t("title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("subtitle")}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{tLang("label")}</CardTitle>
            <CardDescription>{t("languageHint")}</CardDescription>
          </CardHeader>
          <CardContent>
            <LanguageSwitcher />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{tTheme("label")}</CardTitle>
            <CardDescription>{translateUi(locale, "Light · Dark · System")}</CardDescription>
          </CardHeader>
          <CardContent>
            <ThemeSwitcher variant="select" />
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>{tSound("title")}</CardTitle>
            <CardDescription>{tSound("subtitle")}</CardDescription>
          </CardHeader>
          <CardContent>
            <SoundSettingsPanel />
          </CardContent>
        </Card>

        <InstallCard />

        {session?.user?.id && isEmailConfigured() ? (
          <RemindersCard initial={await getReminders(session.user.id)} email={session.user.email ?? ""} />
        ) : null}

        <SignOutCard />
      </div>
    </div>
  );
}
