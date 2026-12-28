import { isAiConfigured } from "@/lib/ai";
import { GRAMMAR } from "@/data/grammar";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AiCard } from "@/components/admin/ai-card";
import { PublishLessonsButton } from "@/components/admin/publish-lessons-button";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/format";
import { getReminderInfo } from "@/services/reminder-service";
import { getAdminSummary, getAdminUserProgressList } from "@/services/progress-service";

async function safeCounts() {
  try {
    const [
      levels,
      categories,
      topics,
      vocabularyTopics,
      vocabularyWords,
      reading,
      listening,
      speaking,
      quizzes,
    ] = await Promise.all([
      prisma.level.count(),
      prisma.category.count(),
      prisma.topic.count(),
      prisma.vocabularyTopic.count(),
      prisma.vocabularyWord.count(),
      prisma.readingText.count(),
      prisma.listeningTask.count(),
      prisma.speakingTask.count(),
      prisma.quiz.count(),
    ]);
    return {
      levels,
      categories,
      topics,
      vocabularyTopics,
      vocabularyWords,
      reading,
      listening,
      speaking,
      quizzes,
    };
  } catch {
    return null;
  }
}

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Names and emails below: admins only.
  const session = await auth();
  if (!session?.user?.isAdmin) notFound();

  const counts = await safeCounts();
  const users = await getAdminUserProgressList().catch(() => []);
  const reminders = await getReminderInfo();
  const summary = await getAdminSummary().catch(() => null);

  const sections = [
    {
      title: "Vocabulary",
      href: "/vocabulary",
      description: "Topics, words, flashcards, and vocabulary tests.",
      count: counts?.vocabularyTopics ?? 0,
      extra: `${counts?.vocabularyWords ?? 0} words`,
    },
    {
      title: "Reading",
      href: "/reading",
      description: "Texts, important words, and comprehension tests.",
      count: counts?.reading ?? 0,
    },
    {
      title: "Listening",
      href: "/listening",
      description: "Audio lessons, transcripts, and listening tests.",
      count: counts?.listening ?? 0,
    },
    {
      title: "Speaking",
      href: "/speaking",
      description: "Speaking tasks, recording, and self-evaluation.",
      count: counts?.speaking ?? 0,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-3xl font-bold tracking-tight">
              Admin Panel
            </h1>
            <Badge variant="warning">CMS</Badge>
          </div>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Curriculum overview and real user progress from PostgreSQL.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <PublishLessonsButton
            units={Object.entries(GRAMMAR).map(([level, units]) => ({ level, count: units.length }))}
          />
          <Button asChild variant="outline">
            <Link href="/dashboard">Back to app</Link>
          </Button>
        </div>
      </div>

      <AiCard configured={isAiConfigured()} />

      <Card lang="ru">
        <CardHeader>
          <CardTitle>Напоминания на почту</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1 text-sm">
          <p>Включили учеников: {reminders.people}</p>
          <p>
            {reminders.last
              ? `Последняя рассылка: ${formatDateTime(reminders.last.at, "ru")}. Отправлено: ${reminders.last.sent}, не ушло: ${reminders.last.failed}.`
              : "Рассылки ещё не было. Она идёт каждый вечер между 19:00 и 20:00."}
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Users" value={summary?.users ?? 0} />
        <Stat label="New in 7 days" value={summary?.newUsers ?? 0} />
        <Stat label="Active in 24 hours" value={summary?.activeUsers ?? 0} />
        <Stat label="Tests in 7 days" value={summary?.tests ?? 0} />
        <Stat label="Levels" value={counts?.levels ?? 0} />
        <Stat label="Categories" value={counts?.categories ?? 0} />
        <Stat label="Course topics" value={counts?.topics ?? 0} />
        <Stat label="Quizzes" value={counts?.quizzes ?? 0} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {sections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between gap-2">
                <span>{section.title}</span>
                <Badge variant="primary">{section.count}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{section.description}</p>
              {"extra" in section && section.extra ? (
                <p className="text-xs text-muted-foreground">{section.extra}</p>
              ) : null}
              <Button asChild size="sm">
                <Link href={section.href}>Open published</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {users.length === 0 ? (
            <p className="text-sm text-muted-foreground">No users yet.</p>
          ) : (
            users.map((user) => (
              <div
                key={user.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border px-3 py-2 text-sm"
              >
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                  <p className="text-xs text-muted-foreground">
                    Joined {user.createdAt.slice(0, 10)} · last active{" "}
                    {user.lastActivityAt?.slice(0, 10) ?? "never"}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <Badge variant="primary">{user.currentLevel}</Badge>
                  <Badge>{user.overall}% overall</Badge>
                  <Badge variant="accent">🔥 {user.streak}</Badge>
                  <span className="text-muted-foreground">
                    {user.tests} tests · {user.words} words
                  </span>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="mt-1 font-display text-2xl font-bold">{value}</p>
      </CardContent>
    </Card>
  );
}
