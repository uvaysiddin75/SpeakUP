import { useTranslations } from "next-intl";
import { SubjectList } from "@/components/study/subject-list";

export function SubjectsSection() {
  const t = useTranslations("home");
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{t("subjectsTitle")}</h2>
        <p className="mt-3 text-lg text-muted-foreground">{t("subjectsSubtitle")}</p>
      </div>
      <div className="mt-10">
        <SubjectList />
      </div>
    </section>
  );
}
