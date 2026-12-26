import { useTranslations } from "next-intl";
import { LEVEL_META } from "@/lib/curriculum";
import { cn } from "@/lib/utils";

/** Six steps from A1 to C2. Each one is higher than the last. */
export function LevelLadder({ current }: { current?: string }) {
  const t = useTranslations("home.levels");
  return (
    <ol className="grid grid-cols-6 items-end gap-1.5 sm:gap-3">
      {LEVEL_META.map((level, index) => {
        const here = level.slug === current;
        return (
          <li key={level.code} data-level={level.slug} className="min-w-0">
            <div
              className={cn(
                "flex flex-col justify-between rounded-t-2xl p-2 sm:p-4",
                here ? "bg-primary text-primary-foreground" : "bg-primary/12 text-foreground",
              )}
              style={{ height: `${5.5 + index * 1.6}rem` }}
              aria-current={here ? "step" : undefined}
            >
              <span className="font-display text-lg font-bold sm:text-2xl">{level.code}</span>
              <span className="sr-only">{t(`${level.code}.name`)}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
