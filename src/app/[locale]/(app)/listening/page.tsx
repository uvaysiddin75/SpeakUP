import { setRequestLocale } from "next-intl/server";
import { SkillHubClient } from "@/components/skills/skill-hub-client";
import { listListeningLessons } from "@/services/skills-service";
import { translateTitle } from "@/data/titles";
import { translateUi } from "@/i18n/ui";

export default async function ListeningPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const u = (text: string) => translateUi(locale, text);

  let lessons: Awaited<ReturnType<typeof listListeningLessons>> = [];
  try {
    lessons = await listListeningLessons();
  } catch {
    lessons = [];
  }

  const items = lessons.map((lesson) => ({
    id: lesson.id,
    slug: lesson.slug,
    title: lesson.title,
    description: translateTitle(locale, lesson.title) ?? lesson.description ?? u("Listening practice with transcript and quiz."),
    levelCode: lesson.levelCode,
    difficulty: lesson.difficulty,
    lessonsCount: Math.max(1, lesson._count.questions),
    href: `/listening/${lesson.levelCode.toLowerCase()}/${lesson.slug}`,
  }));

  return (
    <SkillHubClient
      title={u("Listening")}
      subtitle={u("Short dialogues and stories to listen to, with the text and questions.")}
      skill="listening"
      items={items}
      accent="#7c3aed"
    />
  );
}
