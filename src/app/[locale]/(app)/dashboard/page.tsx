import { auth } from "@/auth";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DashboardClient } from "@/components/dashboard/dashboard-client";
import { InstallStrip } from "@/components/app/install";
import { RatingStrip } from "@/components/league/rating-strip";
import { SubjectList } from "@/components/study/subject-list";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { getPlacedLevel } from "@/services/placed-level";
import { getStudyDone } from "@/services/study-service";
import { getDashboardProgress } from "@/services/progress-service";
import type { DashboardProgress } from "@/services/progress-service";

function emptyDashboard(): DashboardProgress {
  return {
    overallPercent: 0,
    currentLevel: "A1",
    lessonsCompleted: 0,
    topicsCompleted: 0,
    subtopicsCompleted: 0,
    testsCompleted: 0,
    testsPassed: 0,
    averageScore: 0,
    wordsLearned: 0,
    learningTimeSec: 0,
    currentStreak: 0,
    longestStreak: 0,
    skills: [
      { key: "grammar", title: "Grammar", percent: 0, done: 0, total: 0 },
      { key: "vocabulary", title: "Vocabulary", percent: 0, done: 0, total: 0 },
      { key: "reading", title: "Reading", percent: 0, done: 0, total: 0 },
      { key: "listening", title: "Listening", percent: 0, done: 0, total: 0 },
      { key: "writing", title: "Writing", percent: 0, done: 0, total: 0 },
      { key: "speaking", title: "Speaking", percent: 0, done: 0, total: 0 },
    ],
    levels: [],
    categories: [],
    recentActivity: [],
    streakDays: [false, false, false, false, false, false, false],
    continueHref: "/courses",
    continueLabel: "Courses",
  };
}

export default async function DashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const session = await auth();
  const userId = session?.user?.id;

  let data = emptyDashboard();
  let authenticated = false;
  let placed: string | null = null;
  let studyDone: ReadonlySet<string> = new Set();

  if (userId) {
    try {
      [data, placed, studyDone] = await Promise.all([
        getDashboardProgress(userId),
        getPlacedLevel(userId),
        getStudyDone(userId),
      ]);
      authenticated = true;
    } catch {
      data = emptyDashboard();
    }
  }

  const t = await getTranslations();

  return (
    <DashboardClient
      subjects={
        <>
          <InstallStrip />
          <RatingStrip />
          <section>
            <h2 className="mb-3 font-display text-xl font-bold">{t("nav.subjects")}</h2>
            <SubjectList done={studyDone} />
          </section>
        </>
      }
      placement={
        placed ? null : (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-accent p-5 text-accent-foreground">
            <p className="max-w-xl font-medium">{t("placement.banner")}</p>
            <Button asChild className="bg-accent-foreground text-white hover:bg-accent-foreground/85">
              <Link href="/placement">{t("placement.title")}</Link>
            </Button>
          </div>
        )
      }
      data={data}
      authenticated={authenticated}
      userName={session?.user?.name ?? null}
    />
  );
}
