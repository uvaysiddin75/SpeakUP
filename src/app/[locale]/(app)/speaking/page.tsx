import { setRequestLocale } from "next-intl/server";
import { SkillHubClient } from "@/components/skills/skill-hub-client";
import { listSpeakingLessons } from "@/services/skills-service";
import { translateTitle } from "@/data/titles";
import { translateUi } from "@/i18n/ui";

export default async function SpeakingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const u = (text: string) => translateUi(locale, text);

  let lessons: Awaited<ReturnType<typeof listSpeakingLessons>> = [];
  try {
    lessons = await listSpeakingLessons();
  } catch {
    lessons = [];
  }

  const items = lessons.map((lesson) => ({
    id: lesson.id,
    slug: lesson.slug,
    title: lesson.title,
    description: translateTitle(locale, lesson.title) ?? lesson.prompt,
    levelCode: lesson.levelCode,
    difficulty: lesson.difficulty,
    lessonsCount: 1,
    href: `/speaking/${lesson.levelCode.toLowerCase()}/${lesson.slug}`,
  }));

  return (
    <SkillHubClient
      title={u("Speaking")}
      subtitle={u("Practice speaking with guided tasks, useful phrases, recording, and self-evaluation.")}
      skill="speaking"
      items={items}
      accent="#ea580c"
    />
  );
}
