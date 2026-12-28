import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { InviteActions } from "@/components/league/invite-actions";
import { T } from "@/components/league/texts";
import { EmblemView } from "@/components/profile/emblem-maker";
import { pick } from "@/components/profile/texts";
import { Scene } from "@/components/scene/scene";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { codeSchema } from "@/lib/league";
import { findInviter } from "@/services/league-service";

type Props = { params: Promise<{ locale: string; code: string }> };

const find = async (code: string) => (codeSchema.safeParse(code).success ? findInviter(code) : null);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, code } = await params;
  const inviter = await find(code);
  const title = inviter ? `${inviter.name} ${pick(locale, T.invites)}` : pick(locale, T.friends);
  return { title, openGraph: { title, siteName: "SpeakUp" }, robots: { index: false } };
}

export default async function InvitePage({ params }: Props) {
  const { locale, code } = await params;
  setRequestLocale(locale);
  const [inviter, session] = await Promise.all([find(code), auth()]);
  const mine = Boolean(inviter && session?.user?.id === inviter.userId);

  return (
    <section className="speakup-hero-panel relative -mt-20 flex min-h-[38rem] items-center overflow-hidden px-4 pb-24 pt-36 text-white">
      <Scene name="night" />
      <div className="relative mx-auto w-full max-w-3xl">
        {inviter && !mine ? (
          <>
            <EmblemView emblem={inviter.emblem} size={288} className="h-32 w-32" />
            <h1 className="mt-6 max-w-2xl break-words font-loud text-3xl font-bold leading-tight sm:text-4xl">
              {inviter.name} {pick(locale, T.invites)}
            </h1>
            <p className="mb-8 mt-4 max-w-xl text-lg text-white/90">{pick(locale, T.invitesText)}</p>
            <InviteActions code={code} signedIn={Boolean(session?.user?.id)} />
          </>
        ) : (
          <>
            <h1 className="max-w-xl font-loud text-2xl font-bold leading-snug sm:text-3xl">
              {pick(locale, mine ? T.self : T.gone)}
            </h1>
            <Button asChild variant="accent" className="mt-8">
              <Link href={mine ? "/rating?tab=friends" : "/"}>{pick(locale, mine ? T.title : T.home)}</Link>
            </Button>
          </>
        )}
      </div>
    </section>
  );
}
