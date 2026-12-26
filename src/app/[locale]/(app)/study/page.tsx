import { Scene } from "@/components/scene/scene";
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
      <header className="speakup-hero-panel relative overflow-hidden rounded-3xl p-6 text-white md:p-8 md:py-12">
        <Scene name="code" className="opacity-60" />
        <h1 className="relative font-display text-3xl font-bold tracking-tight md:text-4xl">{t("title")}</h1>
        <p className="relative mt-2 max-w-2xl text-white/90">{t("subtitle")}</p>
      </header>
      <SubjectList done={done} />
    </div>
  );
}
