import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmailAuthForm } from "@/components/auth/email-auth-form";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { isEmailConfigured } from "@/lib/mailer";

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.register");
  const tNav = await getTranslations("nav");
  const tAccount = await getTranslations("account");

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("title")}</CardTitle>
        <CardDescription>{t("subtitle")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {tAccount("googleHint")}
        </p>
        <GoogleSignInButton
          label={tAccount("google")}
          callbackUrl={`/${locale}/dashboard`}
        />
        {isEmailConfigured() ? (
          <>
            <p className="text-center text-sm text-muted-foreground">{tAccount("or")}</p>
            <EmailAuthForm initialMode="register" />
          </>
        ) : null}
        <p className="text-center text-sm text-muted-foreground">
          <Link href="/login" className="font-medium text-primary hover:underline">
            {tNav("login")}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
