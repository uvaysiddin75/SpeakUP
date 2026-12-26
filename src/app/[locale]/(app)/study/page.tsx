import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { SubjectList } from "@/components/study/subject-list";
import { getStudyDone } from "@/services/study-service";

export default async function StudyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("study");
  const session = await auth();
  const done = session?.user?.id ? await getStudyDone(session.user.id) : new Set<string>();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl font-bold tracking-tight">{t("title")}</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{t("subtitle")}</p>
      </header>
      <SubjectList done={done} />
    </div>
  );
}
