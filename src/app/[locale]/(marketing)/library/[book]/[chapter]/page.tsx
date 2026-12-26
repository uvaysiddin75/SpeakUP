import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { coverColour } from "@/components/library/book-cover";
import { ChapterBody } from "@/components/library/chapter-body";
import { PrintButton } from "@/components/library/print-button";
import { Button } from "@/components/ui/button";
import { findBook } from "@/data/library/books";
import { say } from "@/data/study";
import { Link, redirect } from "@/i18n/navigation";

type Props = { params: Promise<{ locale: string; book: string; chapter: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, book: slug, chapter } = await params;
  const book = findBook(slug);
  const found = book?.chapters[Number(chapter) - 1];
  return book && found ? { title: `${say(locale, found.title)}. ${say(locale, book.title)}` } : {};
}

export default async function ChapterPage({ params }: Props) {
  const { locale, book: slug, chapter: number } = await params;
  setRequestLocale(locale);
  const book = findBook(slug);
  const index = Number(number) - 1;
  const chapter = book?.chapters[index];
  if (!book || !chapter) notFound();
  const session = await auth();
  if (!session?.user?.id) redirect({ href: "/login", locale });

  const t = await getTranslations("library");
  const next = book.chapters[index + 1];

  return (
    <div {...coverColour(book)} className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14 print:max-w-none print:p-0">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href={`/library/${book.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {say(locale, book.title)}
        </Link>
        <PrintButton label={t("print")} />
      </div>
      <header className="mb-10 mt-8 border-b-4 border-primary pb-6 print:mt-0">
        <p className="text-muted-foreground">{t("chapterOf", { number: index + 1, total: book.chapters.length })}</p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">{say(locale, chapter.title)}</h1>
      </header>

      <ChapterBody chapter={chapter} locale={locale} />

      <p className="mt-12 hidden text-sm print:block">SpeakUp, speakup-gold.vercel.app</p>
      <nav className="mt-14 flex flex-wrap justify-between gap-3 border-t border-border pt-6 print:hidden" aria-label={t("contents")}>
        {index > 0 ? (
          <Button asChild variant="outline">
            <Link href={`/library/${book.slug}/${index}`}>
              <ArrowLeft className="h-4 w-4" aria-hidden />
              {t("previous")}
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button asChild className="h-auto min-h-11 whitespace-normal py-2.5 text-left">
            <Link href={`/library/${book.slug}/${index + 2}`}>
              {say(locale, next.title)}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </Button>
        ) : (
          <Button asChild>
            <Link href="/library">{t("title")}</Link>
          </Button>
        )}
      </nav>
    </div>
  );
}
