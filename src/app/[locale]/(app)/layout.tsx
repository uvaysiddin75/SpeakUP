import { cookies } from "next/headers";
import { auth } from "@/auth";
import { InviteBanner } from "@/components/league/invite-actions";
import { redirect } from "@/i18n/navigation";
import { setRequestLocale } from "next-intl/server";
import { AppTopBar } from "@/components/layout/app-top-bar";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { Sidebar } from "@/components/layout/sidebar";
import { codeSchema, INVITE_COOKIE } from "@/lib/league";
import { findInviter } from "@/services/league-service";
import { PageTransition } from "@/components/motion/page-transition";

export default async function AppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Lessons are for signed-in learners. The proxy catches missing cookies, this catches expired ones.
  const session = await auth();
  if (!session?.user?.id) redirect({ href: "/login", locale });

  const invite = codeSchema.safeParse((await cookies()).get(INVITE_COOKIE)?.value);
  const inviter = invite.success ? await findInviter(invite.data).catch(() => null) : null;

  return (
    <div className="flex min-h-screen bg-background">
      <div className="hidden lg:block">
        <div className="sticky top-0 h-screen">
          <Sidebar />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopBar />
        <main className="flex-1 px-4 py-6 pb-24 md:px-6 md:pb-8 lg:px-8">
          <PageTransition className="mx-auto w-full max-w-6xl">
            {inviter && inviter.userId !== session?.user?.id ? (
              <InviteBanner code={invite.data!} name={inviter.name} emblem={inviter.emblem} />
            ) : null}
            {children}
          </PageTransition>
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
}
