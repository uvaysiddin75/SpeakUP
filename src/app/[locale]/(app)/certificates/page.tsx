import type { Metadata } from "next";
import { getLocale, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { GetCertificateButton } from "@/components/certificate/get-button";
import { subjectName } from "@/components/certificate/subject-name";
import { T } from "@/components/certificate/texts";
import { Scene } from "@/components/scene/scene";
import { SubjectMark } from "@/components/study/subject-mark";
import { Button } from "@/components/ui/button";
import { say } from "@/data/study";
import { Link, redirect } from "@/i18n/navigation";
import { getGoals, type Goal } from "@/services/certificate-service";

export async function generateMetadata(): Promise<Metadata> {
  return { title: say(await getLocale(), T.title) };
}

export default async function CertificatesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();
  if (!session?.user?.id) return redirect({ href: "/login", locale });
  const goals = await getGoals(session.user.id);
  const name = session.user.name ?? "";
  const t = (key: keyof typeof T) => say(locale, T[key]);
  const isLevel = (goal: Goal) => goal.subject.startsWith("english-");

  const action = (goal: Goal) => {
    if (goal.certificate) {
      return (
        <Button asChild size="sm">
          <Link href={`/certificate/${goal.certificate.code}`}>{t("open")}</Link>
        </Button>
      );
    }
    if (goal.done >= goal.total) return <GetCertificateButton subject={goal.subject} name={name} />;
    return (
      <Button asChild size="sm" variant="outline">
        <Link href={isLevel(goal) ? `/courses/${goal.subject.replace("english-", "")}` : `/study/${goal.subject}`}>
          {t(isLevel(goal) ? "toTest" : goal.done ? "go" : "start")}
        </Link>
      </Button>
    );
  };

  return (
    <div className="space-y-10">
      <header className="speakup-hero-panel relative overflow-hidden rounded-3xl p-6 text-white sm:p-10">
        <Scene name="suzani" />
        <h1 className="relative font-loud text-2xl font-bold sm:text-3xl">{t("title")}</h1>
        <p className="relative mt-3 max-w-xl text-white/90">{t("lead")}</p>
        <p className="relative mt-3 text-sm text-white/80">{t("note")}</p>
      </header>

      {(
        [
          ["courses", goals.filter((goal) => !isLevel(goal))],
          ["levels", goals.filter(isLevel)],
        ] as const
      ).map(([title, list]) => (
        <section key={title}>
          <h2 className="font-display text-xl font-bold">{t(title)}</h2>
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {list.map((goal) => (
              <li
                key={goal.subject}
                data-subject={isLevel(goal) ? "english" : goal.subject}
                className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4"
              >
                <SubjectMark subject={isLevel(goal) ? "english" : goal.subject} className="h-11 w-11 shrink-0" />
                <div className="min-w-0 flex-1 basis-44">
                  <p className="font-semibold">{subjectName(locale, goal.subject)}</p>
                  {isLevel(goal) ? (
                    goal.done ? null : (
                      <p className="text-sm text-muted-foreground">{t("notPassed")}</p>
                    )
                  ) : (
                    <div className="mt-1.5 flex items-center gap-3">
                      <span className="h-2 max-w-60 flex-1 overflow-hidden rounded-full bg-muted">
                        <span
                          className="block h-full rounded-full bg-primary"
                          style={{ width: `${(goal.done / goal.total) * 100}%` }}
                        />
                      </span>
                      <span className="text-sm tabular-nums text-muted-foreground">
                        {goal.done}/{goal.total}
                      </span>
                    </div>
                  )}
                </div>
                {action(goal)}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
