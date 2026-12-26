import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BookCover, coverColour } from "@/components/library/book-cover";
import { Button } from "@/components/ui/button";
import { findBook } from "@/data/library/books";
import { say } from "@/data/study";
import { Link } from "@/i18n/navigation";

type Props = { params: Promise<{ locale: string; book: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, book: slug } = await params;
  const book = findBook(slug);
  return book ? { title: say(locale, book.title), description: say(locale, book.about) } : {};
}

export default async function BookPage({ params }: Props) {
  const { locale, book: slug } = await params;
  setRequestLocale(locale);
  const book = findBook(slug);
  if (!book) notFound();
  const t = await getTranslations("library");

  return (
    <div {...coverColour(book)} className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <Link href="/library" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {t("title")}
      </Link>
      <div className="mt-6 grid gap-8 sm:grid-cols-[13rem_1fr] sm:gap-12">
        <BookCover book={book} className="w-44 sm:w-full" />
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{say(locale, book.title)}</h1>
          <p className="mt-3 max-w-xl text-lg text-muted-foreground">{say(locale, book.about)}</p>
          <Button asChild size="lg" className="mt-6">
            <Link href={`/library/${book.slug}/1`}>{t("read")}</Link>
          </Button>
          <h2 className="mt-10 font-display text-xl font-bold">{t("contents")}</h2>
          <ol className="mt-3 divide-y divide-border border-y border-border">
            {book.chapters.map((chapter, index) => (
              <li key={index}>
                <Link
                  href={`/library/${book.slug}/${index + 1}`}
                  className="flex gap-4 py-3.5 font-medium hover:text-primary hover:underline"
                >
                  <span className="w-7 shrink-0 text-right tabular-nums text-muted-foreground">{index + 1}</span>
                  {say(locale, chapter.title)}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
