"use client";

import { useLocale } from "next-intl";
import { T, type LeagueText } from "@/components/league/texts";
import { pick } from "@/components/profile/texts";

export function useLeagueText() {
  const locale = useLocale();
  return (key: LeagueText) => pick(locale, T[key]);
}
