import type { Metadata } from "next";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { ProfileClient } from "@/components/profile/profile-client";
import { ProfileStats } from "@/components/profile/profile-stats";
import { redirect } from "@/i18n/navigation";
import { getProfile, getStudyStats } from "@/services/profile-service";
import { getDashboardProgress } from "@/services/progress-service";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await getLocale(), namespace: "nav" });
  return { title: t("profile") };
}

export default async function ProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();
  if (!session?.user?.id) return redirect({ href: "/login", locale });
  const userId = session.user.id;

  const [profile, stats, data] = await Promise.all([
    getProfile(userId),
    getStudyStats(userId),
    getDashboardProgress(userId),
  ]);
  return (
    <ProfileClient profile={profile} email={session.user.email ?? null} level={data.currentLevel} streak={data.currentStreak}>
      <ProfileStats data={data} stats={stats} />
    </ProfileClient>
  );
}
