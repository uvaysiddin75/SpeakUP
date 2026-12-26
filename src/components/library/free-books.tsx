"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import type { FreeBook } from "@/data/library/free-books";
import { cn } from "@/lib/utils";

const TOPICS = ["all", "code", "math", "science", "life", "fiction"] as const;

type Row = Omit<FreeBook, "about"> & { about: string };

export function FreeBooks({ books }: { books: Row[] }) {
  const t = useTranslations("library");
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("all");
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase();
  const shown = books.filter(
    (book) =>
      (topic === "all" || book.topic === topic) &&
      (!words || `${book.title} ${book.author} ${book.about}`.toLowerCase().includes(words)),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("filter")}>
        {TOPICS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={topic === name}
            onClick={() => setTopic(name)}
            className={cn(
              "h-10 rounded-full border px-4 text-sm font-semibold transition-colors",
              topic === name
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:border-primary",
            )}
          >
            {t(`topics.${name}`)}
          </button>
        ))}
      </div>
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={t("search")}
        aria-label={t("search")}
        className="mt-4 h-11 w-full max-w-md rounded-full border border-border bg-card px-5 outline-none focus:border-primary"
      />
      <p className="mt-5 text-sm text-muted-foreground" role="status">
        {shown.length ? t("found", { count: shown.length }) : t("nothing")}
      </p>
      <ul className="mt-3 grid gap-x-12 md:grid-cols-2">
        {shown.map((book) => (
          <li key={book.url} className="border-t border-border">
            <a href={book.url} target="_blank" rel="noreferrer" className="group flex h-full gap-4 py-5">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-bold leading-snug group-hover:text-primary group-hover:underline">
                  {book.title}
                </span>
                <span className="block text-sm text-muted-foreground">{book.author}</span>
                <span className="mt-1.5 block">{book.about}</span>
                <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span>{t(`languages.${book.language}`)}</span>
                  {book.level ? <span>{t("level", { level: book.level })}</span> : null}
                  <span>{book.licence === "Public domain" ? t("publicDomain") : book.licence === "Free to read" ? t("free") : book.licence}</span>
                </span>
              </span>
              <ExternalLink className="mt-1.5 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
