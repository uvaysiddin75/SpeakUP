import { auth } from "@/auth";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getTestHistory } from "@/services/progress-service";
import { translateUi } from "@/i18n/ui";
import { formatDateTime } from "@/lib/format";

export default async function ProgressTestsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const u = (text: string) => translateUi(locale, text);

  const session = await auth();
  const userId = session?.user?.id;
  const tests = userId ? await getTestHistory(userId).catch(() => []) : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">
            {u("Test history")}
          </h1>
          <p className="mt-1 text-muted-foreground">
            {u("Real attempts saved in the database. Best scores never decrease.")}
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/progress">{u("Back to progress")}</Link>
        </Button>
      </div>

      {!userId ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
            <p className="text-sm text-muted-foreground">{u("Sign in to see your test history.")}</p>
            <Button asChild>
              <Link href="/login">{u("Sign in")}</Link>
            </Button>
          </CardContent>
        </Card>
      ) : tests.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-muted-foreground">
            {u("No tests completed yet.")}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {tests.map((test) => (
            <Card key={test.id}>
              <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="font-semibold">{test.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {test.correctAnswers}/{test.totalQuestions}{" "}{u("correct ·")}{" "}
                    {test.wrongAnswers}{" "}{u("wrong ·")}{" "}{test.attempts}{" "}{u("attempt(s)")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDateTime(test.completedAt, locale)}
                  </p>
                </div>
                <Badge variant={test.passed ? "success" : "danger"}>
                  {test.score}% · {test.passed ? u("Passed") : u("Failed")}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
