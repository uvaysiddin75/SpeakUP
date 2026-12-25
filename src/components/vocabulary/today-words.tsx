"use client";

import { useEffect, useRef } from "react";
import { VocabularyFlashcards, type FlashcardWord } from "./vocabulary-flashcards";
import { useRouter } from "@/i18n/navigation";

/** Flashcards for the daily words. Refreshes the goal and awards after a word is saved. */
export function TodayWords({
  topicId,
  words,
  learnedIds,
}: {
  topicId: string;
  words: FlashcardWord[];
  learnedIds: string[];
}) {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return (
    <VocabularyFlashcards
      topicId={topicId}
      words={words}
      initiallyLearned={learnedIds}
      onLearnedChange={() => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => router.refresh(), 1500);
      }}
    />
  );
}
