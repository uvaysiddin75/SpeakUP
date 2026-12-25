import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { Link, redirect } from "@/i18n/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SignInOptions } from "@/components/auth/sign-in-options";

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const session = await auth();
  if (session?.user?.id) redirect({ href: "/dashboard", locale });

  const t = await getTranslations("pages.login");
  const tNav = await getTranslations("nav");

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("title")}</CardTitle>
        <CardDescription>{t("subtitle")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <SignInOptions mode="login" callbackUrl={`/${locale}/dashboard`} />
        <p className="text-center text-sm text-muted-foreground">
          <Link href="/register" className="font-medium text-primary hover:underline">
            {tNav("signUp")}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
