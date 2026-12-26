"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CHANNEL_COOKIE, TELEGRAM_CHANNEL } from "@/data/site/links";

/**
 * An invitation to the Telegram channel before the sign-in form.
 * Telegram tells a site nothing about a visitor, so the subscription itself is not checked.
 */
export function ChannelStep({ seen, children }: { seen: boolean; children: React.ReactNode }) {
  const t = useTranslations("channel");
  const [done, setDone] = useState(seen);

  if (done) return <div className="space-y-3">{children}</div>;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold">{t("title")}</h2>
        <p className="mt-1 text-muted-foreground">{t("text")}</p>
      </div>
      <Button asChild className="w-full" size="lg">
        <a href={TELEGRAM_CHANNEL} target="_blank" rel="noreferrer">
          <Send className="h-5 w-5" aria-hidden />
          {t("open")}
        </a>
      </Button>
      <Button
        variant="outline"
        className="w-full"
        size="lg"
        onClick={() => {
          document.cookie = `${CHANNEL_COOKIE}=1; path=/; max-age=31536000; samesite=lax`;
          setDone(true);
        }}
      >
        {t("next")}
      </Button>
    </div>
  );
}
