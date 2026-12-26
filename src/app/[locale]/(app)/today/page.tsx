import { Scene } from "@/components/scene/scene";
import { Award, Flame, Gamepad2, MessageCircle, Quote, Target } from "lucide-react";
import { translateTitle } from "@/data/titles";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { TodayWords } from "@/components/vocabulary/today-words";
import { Link, redirect } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { getToday } from "@/services/today-service";

export default async function TodayPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return redirect({ href: "/login", locale });

  const t = await getTranslations("today");
  const today = await getToday(userId);
  const left = today.words.length - today.learnedIds.length;
  const [phrase, phraseRu, phraseUz] = today.phrase;

  return (
    <div className="space-y-6">
      <header className="speakup-hero-panel relative flex min-h-44 flex-wrap items-end justify-between gap-4 overflow-hidden rounded-3xl p-6 text-white md:min-h-52 md:p-8">
        <Scene name="aurora" />
        <div className="relative">
          <p className="text-sm text-white/80">{t("day", { day: today.day })}</p>
          <h1 className="font-display text-3xl font-bold tracking-tight">
            {t("hello", { name: today.name })}
          </h1>
        </div>
        <p className="relative flex items-center gap-2 text-lg font-semibold">
          <Flame className="h-6 w-6 text-accent" aria-hidden />
          {t("streak", { count: today.streak })}
        </p>
      </header>

      <Card>
        <CardContent className="flex flex-wrap items-center gap-4 p-5">
          <Target className="h-8 w-8 shrink-0 text-primary" aria-hidden />
          <div className="min-w-48 flex-1 space-y-2">
            <p className="font-semibold">
              {t("goal")}: {left > 0 ? t("goalLeft", { left }) : t("goalDone")}
            </p>
            <ProgressBar
              value={
                today.words.length
                  ? Math.round((today.learnedIds.length / today.words.length) * 100)
                  : 0
              }
              label={t("words")}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>{t("words")}</CardTitle>
          </CardHeader>
          <CardContent>
            <TodayWords
              topicId={`today-${today.day}`}
              words={today.words}
              learnedIds={today.learnedIds}
            />
          </CardContent>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Quote className="h-5 w-5 text-primary" aria-hidden />
                {t("phrase")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-semibold">{phrase}</p>
              {locale !== "en" ? (
                <p className="mt-1 text-muted-foreground">{locale === "uz" ? phraseUz : phraseRu}</p>
              ) : null}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" aria-hidden />
                {t("question")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-lg font-semibold">{today.question}</p>
              <p className="text-sm text-muted-foreground">{t("questionHint")}</p>
            </CardContent>
          </Card>
          {today.topic ? (
            <Card>
              <CardHeader>
                <CardTitle>{t("topic")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-lg font-semibold">{today.topic.title}</p>
                <p className="text-sm text-muted-foreground">{translateTitle(locale, today.topic.title) ?? today.topic.description}</p>
                <Button asChild>
                  <Link
                    href={`/vocabulary/${today.topic.levelCode.toLowerCase()}/${today.topic.slug}`}
                  >
                    {t("open")}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/courses/a1">{t("lesson")}</Link>
        </Button>
        <Button asChild variant="outline">
          <a href={`/play/index.html?lang=${locale}`}>
            <Gamepad2 className="h-4 w-4" aria-hidden />
            {t("game")}
          </a>
        </Button>
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">{t("badges")}</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {today.badges.map((badge) => {
            const earned = badge.value >= badge.target;
            return (
              <li
                key={badge.key}
                className={cn(
                  "rounded-2xl border p-4 text-center",
                  earned ? "border-warning bg-warning/10" : "border-border",
                )}
              >
                <Award
                  className={cn("mx-auto h-8 w-8", earned ? "text-warning" : "text-muted-foreground/50")}
                  aria-hidden
                />
                <p className="mt-2 text-sm font-semibold">{t(`badge.${badge.key}`)}</p>
                <p className="text-sm text-muted-foreground">
                  {Math.min(badge.value, badge.target)}/{badge.target}
                </p>
              </li>
            );
          })}
        </ul>
        <p className="text-sm text-muted-foreground">{t("tomorrow")}</p>
      </section>
    </div>
  );
}
