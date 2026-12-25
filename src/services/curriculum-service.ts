import { QuizType } from "@prisma/client";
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

type SubtopicRow = {
  slug: string;
  title: string;
  description: string;
  order: number;
  quizzes: { id: string }[];
  progress?: { status: string }[];
};

function isDone(status: string | undefined) {
  return status === "COMPLETED" || status === "MASTERED";
}

/** A lesson opens when the one before it is done. Worked out here, without writing to the database. */
function withStatuses(rows: SubtopicRow[]): CurriculumSubtopic[] {
  return rows.map((row, index) => {
    const saved = row.progress?.[0]?.status;
    const open = index === 0 || isDone(rows[index - 1].progress?.[0]?.status);
    const status = saved && saved !== "LOCKED" ? saved : open ? "AVAILABLE" : "LOCKED";
    return {
      slug: row.slug,
      title: row.title,
      description: row.description,
      order: row.order,
      quizId: row.quizzes[0]?.id ?? null,
      status: status as ProgressStatus,
    };
  });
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

async function buildLevelTreeFromDb(
  levelSlug: string,
  userId?: string,
): Promise<CurriculumLevelTree | null> {
  const level = await prisma.level.findUnique({
    where: { slug: levelSlug, isPublished: true },
    include: {
      progress: userId ? { where: { userId }, take: 1 } : false,
      categories: {
        where: { isPublished: true },
        orderBy: { order: "asc" },
        include: {
          topics: {
            where: { isPublished: true },
            orderBy: { order: "asc" },
            include: {
              progress: userId ? { where: { userId }, take: 1 } : false,
              subtopics: {
                where: { isPublished: true },
                orderBy: { order: "asc" },
                include: {
                  progress: userId ? { where: { userId }, take: 1 } : false,
                  quizzes: {
                    where: { type: QuizType.SUBTOPIC, isPublished: true },
                    take: 1,
                    select: { id: true },
                  },
                },
              },
              quizzes: {
                where: { type: QuizType.TOPIC_FINAL, isPublished: true },
                take: 1,
                select: { id: true },
              },
            },
          },
        },
      },
    },
  });

  if (!level) return null;

  const categories: CurriculumCategory[] = level.categories.map((category) => ({
    type: category.type as CategoryType,
    slug: category.slug,
    name: category.name,
    description: category.description,
    order: category.order,
    topics: category.topics.map((topic) => ({
      slug: topic.slug,
      title: topic.title,
      description: topic.description,
      order: topic.order,
      difficulty: topic.difficulty as Difficulty,
      subtopics: withStatuses(topic.subtopics),
      topicFinalQuizId: topic.quizzes[0]?.id ?? null,
    })),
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
    progressPercent: level.progress?.[0]?.percent ?? 0,
    totalSubtopics,
    completedSubtopics,
  };
}

export async function getLevelTree(
  levelSlug: string,
  userId?: string,
): Promise<CurriculumLevelTree | null> {
  // Published lessons only: there is no generated filler to fall back to.
  return buildLevelTreeFromDb(levelSlug, userId);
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

async function loadLessonFromDb(
  levelSlug: string,
  categorySlug: string,
  topicSlug: string,
  subtopicSlug: string,
): Promise<SubtopicDetail | null> {
  const subtopic = await prisma.subtopic.findFirst({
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
        take: 1,
        select: { id: true },
      },
      topic: {
        include: {
          category: {
            include: { level: true },
          },
        },
      },
    },
  });

  if (!subtopic) return null;

  const { topic } = subtopic;
  const { category } = topic;
  const { level } = category;

  const siblings = await prisma.subtopic.findMany({
    where: { topicId: topic.id, isPublished: true },
    orderBy: { order: "asc" },
    select: { id: true, slug: true },
  });
  const subtopicIndex = siblings.findIndex((item) => item.slug === subtopicSlug);
  let status: ProgressStatus =
    subtopicIndex === 0 ? "AVAILABLE" : "LOCKED";
  let lessonDone = false;
  let progressPercent = 0;

  // Optional user progress — caller may pass via ensure
  try {
    const { auth } = await import("@/auth");
    const session = await auth();
    const userId = session?.user?.id;
    if (userId) {
      const { ensureTopicUnlockState } = await import(
        "@/services/progress-service"
      );
      await ensureTopicUnlockState(userId, topic.id);
      const progress = await prisma.subtopicProgress.findUnique({
        where: { userId_subtopicId: { userId, subtopicId: subtopic.id } },
      });
      if (progress) {
        status = progress.status as ProgressStatus;
        lessonDone = progress.lessonDone;
        progressPercent = progress.progressPercent;
      }
    }
  } catch {
    // guest / auth unavailable
  }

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

export async function getSubtopicDetail(
  levelSlug: string,
  categorySlug: string,
  topicSlug: string,
  subtopicSlug: string,
): Promise<SubtopicDetail | null> {
  return loadLessonFromDb(levelSlug, categorySlug, topicSlug, subtopicSlug);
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
