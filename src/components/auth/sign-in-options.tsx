import { getTranslations } from "next-intl/server";
import { EmailAuthForm } from "@/components/auth/email-auth-form";
import { GitHubSignInButton } from "@/components/auth/github-sign-in-button";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { configuredProviders } from "@/lib/auth-providers";
import { isEmailConfigured } from "@/lib/mailer";

export async function SignInOptions({
  mode,
  callbackUrl,
}: {
  mode: "login" | "register";
  callbackUrl: string;
}) {
  const t = await getTranslations("account");
  const { google, github } = configuredProviders();
  const email = isEmailConfigured();

  if (!google && !github && !email) {
    return (
      <p className="text-sm text-danger" role="alert">
        {t("unavailable")}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">{t("hint")}</p>
      {google ? <GoogleSignInButton label={t("google")} callbackUrl={callbackUrl} /> : null}
      {github ? <GitHubSignInButton label={t("github")} callbackUrl={callbackUrl} /> : null}
      {email ? (
        <>
          {google || github ? (
            <p className="text-center text-sm text-muted-foreground">{t("or")}</p>
          ) : null}
          <EmailAuthForm initialMode={mode} />
        </>
      ) : null}
    </div>
  );
}
