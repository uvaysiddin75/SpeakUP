import type { A1Lesson, A1Unit } from "./types";
import { UNIT_1 } from "./unit-1";
import { UNIT_2 } from "./unit-2";
import { UNIT_3 } from "./unit-3";
import { UNIT_4 } from "./unit-4";
import { UNIT_5 } from "./unit-5";

/** Hand-written A1 grammar. Edit here, then press "Publish A1 lessons" in the admin panel. */
export const A1_UNITS: A1Unit[] = [UNIT_1, UNIT_2, UNIT_3, UNIT_4, UNIT_5];

export function getA1Lesson(slug: string): A1Lesson | undefined {
  for (const unit of A1_UNITS) {
    const lesson = unit.lessons.find((item) => item.slug === slug);
    if (lesson) return lesson;
  }
  return undefined;
}
