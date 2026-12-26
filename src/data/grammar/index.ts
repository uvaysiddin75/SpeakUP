import { A1_EXTRA } from "./a1/extra";
import { A1_FORMS } from "./a1/forms";
import { UNIT_1 as A1_1 } from "./a1/unit-1";
import { UNIT_2 as A1_2 } from "./a1/unit-2";
import { UNIT_3 as A1_3 } from "./a1/unit-3";
import { UNIT_4 as A1_4 } from "./a1/unit-4";
import { UNIT_5 as A1_5 } from "./a1/unit-5";
import { UNIT_6 as A1_6 } from "./a1/unit-6";
import { UNIT_7 as A1_7 } from "./a1/unit-7";
import { UNIT_1 as A2_1 } from "./a2/unit-1";
import { UNIT_2 as A2_2 } from "./a2/unit-2";
import { UNIT_3 as A2_3 } from "./a2/unit-3";
import { UNIT_4 as A2_4 } from "./a2/unit-4";
import { UNIT_5 as A2_5 } from "./a2/unit-5";
import { UNIT_6 as A2_6 } from "./a2/unit-6";
import { UNIT_7 as A2_7 } from "./a2/unit-7";
import { UNIT_8 as A2_8 } from "./a2/unit-8";
import { UNIT_1 as B1_1 } from "./b1/unit-1";
import { UNIT_2 as B1_2 } from "./b1/unit-2";
import { UNIT_3 as B1_3 } from "./b1/unit-3";
import { UNIT_4 as B1_4 } from "./b1/unit-4";
import { UNIT_5 as B1_5 } from "./b1/unit-5";
import { UNIT_1 as B2_1 } from "./b2/unit-1";
import { UNIT_2 as B2_2 } from "./b2/unit-2";
import { UNIT_3 as B2_3 } from "./b2/unit-3";
import { UNIT_4 as B2_4 } from "./b2/unit-4";
import { UNIT_5 as B2_5 } from "./b2/unit-5";
import { UNIT_1 as C1_1 } from "./c1/unit-1";
import { UNIT_2 as C1_2 } from "./c1/unit-2";
import { UNIT_3 as C1_3 } from "./c1/unit-3";
import { UNIT_4 as C1_4 } from "./c1/unit-4";
import { UNIT_5 as C1_5 } from "./c1/unit-5";
import { UNIT_1 as C2_1 } from "./c2/unit-1";
import { UNIT_2 as C2_2 } from "./c2/unit-2";
import { UNIT_3 as C2_3 } from "./c2/unit-3";
import { UNIT_4 as C2_4 } from "./c2/unit-4";
import { UNIT_5 as C2_5 } from "./c2/unit-5";
import type { FullLesson, GrammarUnit } from "./types";

function complete(units: GrammarUnit[]): GrammarUnit<FullLesson>[] {
  return units.map((unit) => ({
    ...unit,
    lessons: unit.lessons.map((lesson) => {
      const extra = lesson.extra ?? A1_EXTRA[lesson.slug];
      if (!extra) throw new Error(`No reading text for ${lesson.slug}`);
      return {
        ...lesson,
        forms: lesson.forms ?? A1_FORMS[lesson.slug]?.forms ?? [],
        mistakes: lesson.mistakes ?? A1_FORMS[lesson.slug]?.mistakes ?? [],
        extra,
      };
    }),
  }));
}

/** The grammar book. After a change, press "Publish lessons" in the admin panel. */
export const GRAMMAR: Record<string, GrammarUnit<FullLesson>[]> = {
  a1: complete([A1_1, A1_2, A1_3, A1_4, A1_5, A1_6, A1_7]),
  a2: complete([A2_1, A2_2, A2_3, A2_4, A2_5, A2_6, A2_7, A2_8]),
  b1: complete([B1_1, B1_2, B1_3, B1_4, B1_5]),
  b2: complete([B2_1, B2_2, B2_3, B2_4, B2_5]),
  c1: complete([C1_1, C1_2, C1_3, C1_4, C1_5]),
  c2: complete([C2_1, C2_2, C2_3, C2_4, C2_5]),
};

export function countLessons(level: string) {
  return (GRAMMAR[level] ?? []).reduce((sum, unit) => sum + unit.lessons.length, 0);
}

export const LESSON_COUNT = Object.keys(GRAMMAR).reduce((sum, level) => sum + countLessons(level), 0);

const LESSONS = new Map(
  Object.entries(GRAMMAR).flatMap(([level, units]) =>
    units.flatMap((unit) => unit.lessons.map((lesson) => [lesson.slug, { level, lesson }] as const)),
  ),
);

/** Lesson slugs are unique across levels. */
export function findLesson(slug: string) {
  return LESSONS.get(slug);
}
