import { setRequestLocale } from "next-intl/server";
import { SkillHubClient } from "@/components/skills/skill-hub-client";
import { listReadingLessons } from "@/services/skills-service";
import { translateTitle } from "@/data/titles";
import { translateUi } from "@/i18n/ui";

export default async function ReadingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const u = (text: string) => translateUi(locale, text);

  let lessons: Awaited<ReturnType<typeof listReadingLessons>> = [];
  try {
    lessons = await listReadingLessons();
  } catch {
    lessons = [];
  }

  const items = lessons.map((lesson) => ({
    id: lesson.id,
    slug: lesson.slug,
    title: lesson.title,
    description: translateTitle(locale, lesson.title) ?? lesson.description ?? u("Reading comprehension practice."),
    levelCode: lesson.levelCode,
    difficulty: lesson.difficulty,
    lessonsCount: Math.max(1, lesson._count.questions),
    href: `/reading/${lesson.levelCode.toLowerCase()}/${lesson.slug}`,
  }));

  return (
    <SkillHubClient
      title={u("Reading")}
      subtitle={u("Short texts with word help and questions.")}
      skill="reading"
      items={items}
      accent="#0369a1"
    />
  );
}
