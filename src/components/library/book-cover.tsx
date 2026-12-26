import { useLocale } from "next-intl";
import { SubjectMark } from "@/components/study/subject-mark";
import { Suzani } from "@/components/ui/suzani";
import type { OwnBook } from "@/data/library/books";
import { say } from "@/data/study";
import { cn } from "@/lib/utils";

export const coverColour = (book: OwnBook) =>
  "level" in book.cover ? { "data-level": book.cover.level } : { "data-subject": book.cover.subject };

/** A cloth cover in the colour of the level or the subject. */
export function BookCover({ book, className }: { book: OwnBook; className?: string }) {
  const locale = useLocale();
  return (
    <span
      {...coverColour(book)}
      aria-hidden
      className={cn(
        "relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-l-sm rounded-r-xl bg-primary p-4 text-left text-primary-foreground",
        "before:absolute before:inset-y-0 before:left-0 before:w-2.5 before:bg-black/20",
        className,
      )}
    >
      <Suzani className="absolute -bottom-1/3 -right-1/3 w-[115%] opacity-35 [animation:none]" />
      <span className="relative pl-2 font-display text-base font-bold leading-tight hyphens-auto break-words lg:text-[0.95rem]">
        {say(locale, book.title)}
      </span>
      <span className="relative pl-2">
        {"level" in book.cover ? (
          <span className="font-loud text-3xl font-bold">{book.mark}</span>
        ) : (
          <SubjectMark subject={book.mark} className="-ml-2 h-14 w-14 bg-transparent text-current" />
        )}
      </span>
    </span>
  );
}
