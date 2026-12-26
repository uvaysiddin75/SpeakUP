import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BookCover } from "@/components/library/book-cover";
import { FreeBooks } from "@/components/library/free-books";
import { PageBody, PageHead } from "@/components/site/page-head";
import { OWN_BOOKS, type OwnBook } from "@/data/library/books";
import { FREE_BOOKS } from "@/data/library/free-books";
import { say } from "@/data/study";
import { Link } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("library");
  return { title: t("title"), description: t("lead", { own: OWN_BOOKS.length, free: FREE_BOOKS.length }) };
}

export default async function LibraryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("library");
  const shelves = [
    { key: "grammar", books: OWN_BOOKS.filter((book) => book.slug.startsWith("grammar-")) },
    { key: "readers", books: OWN_BOOKS.filter((book) => book.slug.startsWith("reader-")) },
    { key: "words", books: OWN_BOOKS.filter((book) => book.slug.startsWith("words-")) },
    { key: "writing", books: OWN_BOOKS.filter((book) => book.slug.startsWith("writing-")) },
    { key: "code", books: OWN_BOOKS.filter((book) => book.topic !== "english") },
  ] as const;

  return (
    <>
      <PageHead title={t("title")} lead={t("lead", { own: OWN_BOOKS.length, free: FREE_BOOKS.length })} scene="night" />
      <PageBody>
        <section>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t("own")}</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">{t("ownText")}</p>
          <div className="mt-8 space-y-10">
            {shelves.map(({ key, books }) => (
              <div key={key}>
                <h3 className="text-lg font-bold">{t(`shelves.${key}`)}</h3>
                <Shelf books={books} locale={locale} />
              </div>
            ))}
          </div>
        </section>
        <section id="free" className="scroll-mt-28">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t("freeTitle")}</h2>
          <p className="mb-6 mt-2 max-w-2xl text-muted-foreground">{t("freeText")}</p>
          <FreeBooks books={FREE_BOOKS.map((book) => ({ ...book, about: say(locale, book.about) }))} />
        </section>
      </PageBody>
    </>
  );
}

function Shelf({ books, locale }: { books: OwnBook[]; locale: string }) {
  return (
    <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {books.map((book) => (
        <li key={book.slug}>
          <Link href={`/library/${book.slug}`} className="block rounded-xl transition-transform hover:-translate-y-1">
            <BookCover book={book} />
            <span className="sr-only">{say(locale, book.title)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
