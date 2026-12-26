"use client";

import { Link } from "@/i18n/navigation";
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Headphones,
  Languages,
  Mic,
  PenLine,
  SpellCheck2,
  Sparkles,
} from "lucide-react";
import { Reveal, Stagger } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Badge } from "@/components/ui/badge";
import { CircularProgress } from "@/components/ui/circular-progress";
import type { DashboardProgress } from "@/services/progress-service";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { useLocale } from "next-intl";
import { translateActivity, useUi } from "@/i18n/ui";
import { formatDateTime, formatLearningTime } from "@/lib/format";

const SKILL_ICONS: Record<string, typeof Languages> = {
  grammar: SpellCheck2,
  vocabulary: Languages,
  reading: BookMarked,
  listening: Headphones,
  writing: PenLine,
  speaking: Mic,
};

const QUICK_ACTIONS = [
  { href: "/courses", title: "Courses", icon: BookOpen },
  { href: "/grammar", title: "Grammar", icon: SpellCheck2 },
  { href: "/vocabulary", title: "Vocabulary", icon: Languages },
  { href: "/writing", title: "Writing", icon: PenLine },
  { href: "/speaking", title: "Speaking", icon: Mic },
  { href: "/tests", title: "Tests", icon: ClipboardCheck },
] as const;

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function DashboardClient({
  data,
  authenticated,
  userName,
  subjects,
  placement,
}: {
  data: DashboardProgress;
  authenticated: boolean;
  userName: string | null;
  /** The list of subjects, rendered on the server. */
  subjects?: ReactNode;
  /** An invitation to the placement test, until it has been taken. */
  placement?: ReactNode;
}) {
  const u = useUi();
  const locale = useLocale();
  const name = userName?.split(" ")[0] || u("Learner");
  const continueSkill =
    data.skills.find((s) => s.percent > 0 && s.percent < 100) ?? data.skills[0];

  return (
    <div className="relative space-y-6">
      <div className="relative z-[1] space-y-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              {u(greeting())}, {name}
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {u("Your learning")}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {authenticated
                ? u("Real progress from your lessons, practice and tests.")
                : u("Sign in to save real progress across devices.")}
            </p>
          </div>
          <Badge variant="primary" className="animate-count-pop">
            {u("Overall")}{" "}{data.overallPercent}%
          </Badge>
        </Reveal>

        {!authenticated ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
              <p className="text-sm text-muted-foreground">
                {u("Progress starts at 0% until you sign in and complete real learning activities.")}
              </p>
              <Button asChild>
                <Link href="/login">{u("Sign in")}</Link>
              </Button>
            </CardContent>
          </Card>
        ) : null}

        {placement}

        <Reveal animation="scale-in">
          <Card className="overflow-hidden border-2 border-primary/40">
            <CardContent className="grid gap-5 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary">{data.currentLevel}</Badge>
                  <Badge variant="accent">{u("Continue")}</Badge>
                </div>
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  {u("Continue where you left off")}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {u(data.continueLabel)}{" "}{u("· next step in your path.")}
                </p>
                <ProgressBar
                  value={continueSkill?.percent ?? 0}
                  label={u("Skill progress")}
                />
                <Button asChild>
                  <Link href={data.continueHref}>{u("Continue")}</Link>
                </Button>
              </div>
              <CircularProgress
                value={data.overallPercent}
                label={u("Overall")}
              />
            </CardContent>
          </Card>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: u("Lessons"), value: data.lessonsCompleted },
            { label: u("Tests passed"), value: data.testsPassed },
            { label: u("Words learned"), value: data.wordsLearned },
            { label: u("Avg score"), value: `${data.averageScore}%` },
          ].map((stat) => (
            <Card key={stat.label} interactive>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="mt-1 font-display text-2xl font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {subjects}

        <Reveal>
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <h2 className="font-display text-xl font-bold">{u("Quick launch")}</h2>
            </div>
            <Stagger
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
              stepMs={60}
            >
              {QUICK_ACTIONS.map(({ href, title, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex flex-col items-center gap-2 rounded-2xl border border-border bg-card px-3 py-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-hover)]"
                >
                  <span className="rounded-xl bg-primary/10 p-2.5 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-sm font-semibold">{u(title)}</span>
                </Link>
              ))}
            </Stagger>
          </div>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <Stagger className="grid gap-4 sm:grid-cols-2" stepMs={80}>
            {data.skills.map((skill) => {
              const Icon = SKILL_ICONS[skill.key] ?? BookOpen;
              return (
                <Card
                  key={skill.key}
                  interactive
                  className="transition-transform duration-300 hover:-translate-y-1"
                >
                  <CardHeader className="flex flex-row items-start justify-between space-y-0">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <span className="card-icon rounded-xl bg-primary/10 p-2 text-primary">
                        <Icon className="h-4 w-4" />
                      </span>
                      {u(skill.title)}
                    </CardTitle>
                    <span className="text-sm font-bold tabular-nums">
                      {skill.percent}%
                    </span>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ProgressBar value={skill.percent} showValue={false} />
                    <p className="text-xs text-muted-foreground">
                      {skill.done} / {skill.total || "—"}{" "}{u("completed")}
                    </p>
                    <Button asChild variant="outline" size="sm">
                      <Link
                        href={
                          skill.key === "grammar" ? "/grammar" : `/${skill.key}`
                        }
                      >
                        {u("Open")}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </Stagger>

          <Reveal animation="slide-left" delayMs={120}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="animate-fire" aria-hidden>
                    {"🔥".repeat(Math.min(3, Math.max(1, data.currentStreak || 1)))}
                  </span>
                  {data.currentStreak}{" "}{u("Day Streak")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-7 gap-1.5">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                    (day, i) => (
                      <div key={day} className="text-center">
                        <div
                          className={cn(
                            "mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold",
                            data.streakDays[i]
                              ? "bg-accent text-accent-foreground"
                              : "bg-muted text-muted-foreground",
                          )}
                        >
                          {data.streakDays[i] ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            u(day)[0]
                          )}
                        </div>
                        <p className="text-[10px] text-muted-foreground">{u(day)}</p>
                      </div>
                    ),
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded-xl bg-muted/70 px-3 py-2">
                    <p className="text-xs text-muted-foreground">{u("Best streak")}</p>
                    <p className="font-semibold">{data.longestStreak}{" "}{u("days")}</p>
                  </div>
                  <div className="rounded-xl bg-muted/70 px-3 py-2">
                    <p className="text-xs text-muted-foreground">{u("Learning time")}</p>
                    <p className="font-semibold">
                      {formatLearningTime(data.learningTimeSec, u)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <div>
          <Reveal className="mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <h2 className="font-display text-xl font-bold">{u("Your levels")}</h2>
          </Reveal>
          <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stepMs={70}>
            {(data.levels.length
              ? data.levels
              : ["A1", "A2", "B1", "B2", "C1", "C2"].map((code) => ({
                  code,
                  slug: code.toLowerCase(),
                  name: code,
                  percent: 0,
                  status: "AVAILABLE",
                }))
            ).map((level, index) => (
              <Card
                key={level.code}
                interactive
                className={cn(
                  "transition-all duration-300 hover:-translate-y-1",
                  level.code === data.currentLevel && "ring-2 ring-primary/40",
                )}
              >
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant={
                        level.code === data.currentLevel ? "primary" : "default"
                      }
                    >
                      {level.code}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{u(level.name)}</span>
                  </div>
                  <ProgressBar value={level.percent} showValue />
                  <Button
                    asChild
                    size="sm"
                    variant={index === 0 ? "primary" : "outline"}
                  >
                    <Link href={`/courses/${level.slug}`}>
                      {level.percent > 0 ? u("Continue") : u("Open")}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Stagger>
        </div>

        <Reveal>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{u("Recent activity")}</CardTitle>
              <Button asChild variant="ghost" size="sm">
                <Link href="/progress">{u("View all")}</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {data.recentActivity.length === 0 ? (
                <p className="text-muted-foreground">
                  {u("No activity yet. Start learning to build your path.")}
                </p>
              ) : (
                data.recentActivity.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-start justify-between gap-2 rounded-xl border border-border bg-muted/30 px-3 py-2"
                  >
                    <div>
                      <p className="font-medium">{translateActivity(locale, item.title)}</p>
                      {item.description ? (
                        <p className="text-xs text-muted-foreground">
                          {item.description}
                        </p>
                      ) : null}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      {formatDateTime(item.createdAt, locale)}
                    </p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
