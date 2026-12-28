import type { Metadata } from "next";
import { headers } from "next/headers";
import { getLocale, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { RatingClient } from "@/components/league/rating-client";
import { T } from "@/components/league/texts";
import { pick } from "@/components/profile/texts";
import { redirect } from "@/i18n/navigation";
import { daysLeft } from "@/lib/league";
import { siteUrl } from "@/lib/site-url";
import { getRating } from "@/services/league-service";

export async function generateMetadata(): Promise<Metadata> {
  return { title: pick(await getLocale(), T.title) };
}

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ tab?: string }> };

export default async function RatingPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();
  if (!session?.user?.id) return redirect({ href: "/login", locale });
  const rating = await getRating(session.user.id);
  const { tab } = await searchParams;
  return (
    <RatingClient
      rating={rating}
      days={daysLeft()}
      link={`${siteUrl(await headers())}/${locale}/invite/${rating.member.code}`}
      isAdmin={Boolean(session.user.isAdmin)}
      initialTab={tab === "friends" ? "friends" : "everyone"}
    />
  );
}
