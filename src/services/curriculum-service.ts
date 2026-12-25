import { QuizType } from "@prisma/client";
import { auth } from "@/auth";
import { cachedContent } from "@/lib/content-cache";
import { prisma } from "@/lib/prisma";
import type {
  BreadcrumbItem,
  CurriculumCategory,
  CurriculumLevelTree,
  CurriculumSubtopic,
  CurriculumTopic,
  LessonExample,
  LessonVocabularyItem,
  SubtopicDetail,
  SubtopicLesson,
} from "@/types/curriculum";
import type {
  CategoryType,
  CefrLevelCode,
  Difficulty,
  ProgressStatus,
} from "@/types";

export type {
  BreadcrumbItem,
  CurriculumCategory,
  CurriculumLevelTree,
  CurriculumSubtopic,
  CurriculumTopic,
  SubtopicDetail,
} from "@/types/curriculum";

function isDone(status: string | undefined) {
  return status === "COMPLETED" || status === "MASTERED";
}

type SavedProgress = { status: string; lessonDone: boolean; progressPercent: number };

async function getSavedProgress(userId: string | undefined, topicIds: string[]) {
  if (!userId) return new Map<string, SavedProgress>();
  const rows = await prisma.subtopicProgress.findMany({
    where: { userId, subtopic: { topicId: { in: topicIds } } },
    select: { subtopicId: true, status: true, lessonDone: true, progressPercent: true },
  });
  return new Map<string, SavedProgress>(rows.map((row) => [row.subtopicId, row]));
}

/** A lesson opens when the one before it is done. Worked out here, without writing to the database. */
function lessonStatus(ids: string[], index: number, saved: Map<string, SavedProgress>) {
  const own = saved.get(ids[index])?.status;
  if (own && own !== "LOCKED") return own as ProgressStatus;
  const open = index === 0 || isDone(saved.get(ids[index - 1])?.status);
  return (open ? "AVAILABLE" : "LOCKED") as ProgressStatus;
}

function countSubtopics(categories: CurriculumCategory[]): number {
  return categories.reduce(
    (sum, category) =>
      sum +
      category.topics.reduce(
        (topicSum, topic) => topicSum + topic.subtopics.length,
        0,
      ),
    0,
  );
}

const loadLevel = cachedContent("level", (slug: string) =>
  prisma.level.findUnique({
    where: { slug, isPublished: true },
    select: {
      id: true,
      code: true,
      slug: true,
      name: true,
      description: true,
      order: true,
      categories: {
        where: { isPublished: true },
        orderBy: { order: "asc" },
        select: {
          type: true,
          slug: true,
          name: true,
          description: true,
          order: true,
          topics: {
            where: { isPublished: true },
            orderBy: { order: "asc" },
            select: {
              id: true,
              slug: true,
              title: true,
              description: true,
              order: true,
              difficulty: true,
              subtopics: {
                where: { isPublished: true },
                orderBy: { order: "asc" },
                select: {
                  id: true,
                  slug: true,
                  title: true,
                  description: true,
                  order: true,
                  quizzes: {
                    where: { type: QuizType.SUBTOPIC, isPublished: true },
                    select: { id: true },
                  },
                },
              },
              quizzes: {
                where: { type: QuizType.TOPIC_FINAL, isPublished: true },
                select: { id: true },
              },
            },
          },
        },
      },
    },
  }),
);

/** Published lessons only: there is no generated filler to fall back to. */
export async function getLevelTree(
  levelSlug: string,
  userId?: string,
): Promise<CurriculumLevelTree | null> {
  const level = await loadLevel(levelSlug);
  if (!level) return null;

  const topicIds = level.categories.flatMap((category) => category.topics.map((topic) => topic.id));
  const [saved, levelProgress] = await Promise.all([
    getSavedProgress(userId, topicIds),
    userId
      ? prisma.levelProgress.findFirst({
          where: { userId, levelId: level.id },
          select: { percent: true },
        })
      : null,
  ]);

  const categories: CurriculumCategory[] = level.categories.map((category) => ({
    type: category.type as CategoryType,
    slug: category.slug,
    name: category.name,
    description: category.description,
    order: category.order,
    topics: category.topics.map((topic) => {
      const ids = topic.subtopics.map((subtopic) => subtopic.id);
      return {
        slug: topic.slug,
        title: topic.title,
        description: topic.description,
        order: topic.order,
        difficulty: topic.difficulty as Difficulty,
        subtopics: topic.subtopics.map((subtopic, index): CurriculumSubtopic => ({
          slug: subtopic.slug,
          title: subtopic.title,
          description: subtopic.description,
          order: subtopic.order,
          quizId: subtopic.quizzes[0]?.id ?? null,
          status: lessonStatus(ids, index, saved),
        })),
        topicFinalQuizId: topic.quizzes[0]?.id ?? null,
      };
    }),
  }));

  const totalSubtopics = countSubtopics(categories);
  const completedSubtopics = categories
    .flatMap((category) => category.topics)
    .flatMap((topic) => topic.subtopics)
    .filter((subtopic) => isDone(subtopic.status)).length;

  return {
    code: level.code as CefrLevelCode,
    slug: level.slug,
    name: level.name,
    description: level.description,
    order: level.order,
    categories,
    progressPercent: levelProgress?.percent ?? 0,
    totalSubtopics,
    completedSubtopics,
  };
}

export async function getCategoryFromLevel(
  levelSlug: string,
  categorySlug: string,
  userId?: string,
): Promise<{ level: CurriculumLevelTree; category: CurriculumCategory } | null> {
  const level = await getLevelTree(levelSlug, userId);
  if (!level) return null;

  const category = level.categories.find((item) => item.slug === categorySlug);
  if (!category) return null;

  return { level, category };
}

export async function getTopicFromLevel(
  levelSlug: string,
  categorySlug: string,
  topicSlug: string,
  userId?: string,
): Promise<{
  level: CurriculumLevelTree;
  category: CurriculumCategory;
  topic: CurriculumTopic;
} | null> {
  const result = await getCategoryFromLevel(levelSlug, categorySlug, userId);
  if (!result) return null;

  const topic = result.category.topics.find((item) => item.slug === topicSlug);
  if (!topic) return null;

  return { ...result, topic };
}

function parseJsonArray<T>(value: unknown): T[] | null {
  if (!Array.isArray(value)) return null;
  return value as T[];
}

const loadLesson = cachedContent(
  "lesson",
  (levelSlug: string, categorySlug: string, topicSlug: string, subtopicSlug: string) =>
    prisma.subtopic.findFirst({
    where: {
      slug: subtopicSlug,
      isPublished: true,
      topic: {
        slug: topicSlug,
        isPublished: true,
        category: {
          slug: categorySlug,
          isPublished: true,
          level: { slug: levelSlug, isPublished: true },
        },
      },
    },
    include: {
      lesson: true,
      practice: { select: { id: true } },
      quizzes: {
        where: { type: QuizType.SUBTOPIC, isPublished: true },
        select: { id: true },
      },
      topic: {
        include: {
          category: { include: { level: true } },
          subtopics: {
            where: { isPublished: true },
            orderBy: { order: "asc" },
            select: { id: true },
          },
        },
      },
    },
  }),
);

export async function getSubtopicDetail(
  levelSlug: string,
  categorySlug: string,
  topicSlug: string,
  subtopicSlug: string,
): Promise<SubtopicDetail | null> {
  const [subtopic, session] = await Promise.all([
    loadLesson(levelSlug, categorySlug, topicSlug, subtopicSlug),
    auth(),
  ]);
  if (!subtopic) return null;

  const { topic } = subtopic;
  const { category } = topic;
  const { level } = category;

  const saved = await getSavedProgress(session?.user?.id, [topic.id]);
  const ids = topic.subtopics.map((item) => item.id);
  const status = lessonStatus(ids, ids.indexOf(subtopic.id), saved);
  const lessonDone = saved.get(subtopic.id)?.lessonDone ?? false;
  const progressPercent = saved.get(subtopic.id)?.progressPercent ?? 0;

  const lesson: SubtopicLesson = subtopic.lesson
    ? {
        explanation: subtopic.lesson.explanation,
        examples:
          parseJsonArray<LessonExample>(subtopic.lesson.examples) ?? [],
        vocabulary: parseJsonArray<LessonVocabularyItem>(
          subtopic.lesson.vocabulary,
        ),
        tips: subtopic.lesson.tips,
        estimatedMin: subtopic.lesson.estimatedMin,
        practiceId: subtopic.practice?.id ?? null,
      }
    : {
        explanation: subtopic.description,
        examples: [],
        vocabulary: null,
        tips: null,
        estimatedMin: 10,
        practiceId: subtopic.practice?.id ?? null,
      };

  return {
    id: subtopic.id,
    slug: subtopic.slug,
    title: subtopic.title,
    description: subtopic.description,
    order: subtopic.order,
    status,
    quizId: subtopic.quizzes[0]?.id ?? null,
    levelSlug: level.slug,
    levelCode: level.code as CefrLevelCode,
    categorySlug: category.slug,
    categoryName: category.name,
    categoryType: category.type as CategoryType,
    topicSlug: topic.slug,
    topicTitle: topic.title,
    lesson,
    lessonDone,
    progressPercent,
  };
}

export type PracticeDetail = {
  id: string;
  title: string;
  instructions: string | null;
  items: Array<{
    id: string;
    type: string;
    prompt: string;
    options: unknown;
    explanation: string | null;
    order: number;
  }>;
  subtopic: SubtopicDetail;
};

export async function getPracticeDetail(
  levelSlug: string,
  categorySlug: string,
  topicSlug: string,
  subtopicSlug: string,
): Promise<PracticeDetail | null> {
  const subtopic = await getSubtopicDetail(
    levelSlug,
    categorySlug,
    topicSlug,
    subtopicSlug,
  );
  if (!subtopic) return null;

  try {
    const practice = await prisma.practice.findFirst({
      where: {
        subtopic: {
          slug: subtopicSlug,
          topic: {
            slug: topicSlug,
            category: {
              slug: categorySlug,
              level: { slug: levelSlug },
            },
          },
        },
      },
      include: {
        items: { orderBy: { order: "asc" } },
      },
    });

    if (practice) {
      return {
        id: practice.id,
        title: practice.title,
        instructions: practice.instructions,
        items: practice.items.map((item) => ({
          id: item.id,
          type: item.type,
          prompt: item.prompt,
          options: item.options,
          explanation: item.explanation,
          order: item.order,
        })),
        subtopic,
      };
    }
  } catch {
    // fall through to placeholder practice
  }

  return {
    id: "static-practice",
    title: `${subtopic.title} Practice`,
    instructions: "Warm-up items before the graded test.",
    items: [],
    subtopic,
  };
}

export function buildCourseBreadcrumbs(params: {
  levelCode: CefrLevelCode;
  levelSlug: string;
  levelName: string;
  categoryName?: string;
  categorySlug?: string;
  topicTitle?: string;
  topicSlug?: string;
  subtopicTitle?: string;
}): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { label: "Courses", href: "/courses" },
    {
      label: `${params.levelCode} · ${params.levelName}`,
      href: `/courses/${params.levelSlug}`,
    },
  ];

  if (params.categoryName && params.categorySlug) {
    items.push({
      label: params.categoryName,
      href: `/courses/${params.levelSlug}/${params.categorySlug}`,
    });
  }

  if (params.topicTitle && params.categorySlug && params.topicSlug) {
    items.push({
      label: params.topicTitle,
      href: `/courses/${params.levelSlug}/${params.categorySlug}/${params.topicSlug}`,
    });
  }

  if (params.subtopicTitle) {
    items.push({ label: params.subtopicTitle });
  }

  return items;
}
