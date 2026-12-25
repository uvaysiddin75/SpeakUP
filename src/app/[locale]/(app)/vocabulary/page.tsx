import { setRequestLocale } from "next-intl/server";
import { SkillHubClient } from "@/components/skills/skill-hub-client";
import { listVocabularyTopics } from "@/services/skills-service";
import { translateTitle } from "@/data/titles";
import { translateUi } from "@/i18n/ui";

export default async function VocabularyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const u = (text: string) => translateUi(locale, text);

  let topics: Awaited<ReturnType<typeof listVocabularyTopics>> = [];
  try {
    topics = await listVocabularyTopics();
  } catch {
    topics = [];
  }

  const items = topics.map((topic) => ({
    id: topic.id,
    slug: topic.slug,
    title: topic.title,
    description: translateTitle(locale, topic.title) ?? topic.description,
    levelCode: topic.levelCode,
    difficulty: topic.difficulty,
    lessonsCount: topic._count.words,
    href: `/vocabulary/${topic.levelCode.toLowerCase()}/${topic.slug}`,
  }));

  return (
    <SkillHubClient
      title={u("Vocabulary")}
      subtitle={u("Learn words by level and topic — flashcards, pronunciation, and tests for A1–C2.")}
      skill="vocabulary"
      items={items}
      accent="#0f766e"
    />
  );
}
