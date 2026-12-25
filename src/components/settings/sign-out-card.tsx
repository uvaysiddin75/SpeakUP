"use client";

import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function SignOutCard() {
  const t = useTranslations("account");
  const locale = useLocale();
  const { data: session } = useSession();
  const [busy, setBusy] = useState(false);

  return (
    <Card className="md:col-span-2">
      <CardHeader>
        <CardTitle>{t("signOutTitle")}</CardTitle>
        <CardDescription>
          {session?.user?.email ? `${session.user.email}. ` : null}
          {t("signOutHint")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          variant="danger"
          disabled={busy}
          aria-busy={busy}
          onClick={() => {
            setBusy(true);
            signOut({ callbackUrl: `/${locale}/login` }).catch(() => setBusy(false));
          }}
        >
          <LogOut className="h-4 w-4" aria-hidden />
          {t("signOut")}
        </Button>
      </CardContent>
    </Card>
  );
}
