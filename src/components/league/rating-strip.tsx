import { ArrowRight, Trophy } from "lucide-react";
import { getLocale } from "next-intl/server";
import { T } from "@/components/league/texts";
import { pick } from "@/components/profile/texts";
import { Link } from "@/i18n/navigation";
import { daysLeft } from "@/lib/league";

/** The way to the rating from the learner's main page. */
export async function RatingStrip() {
  const locale = await getLocale();
  return (
    <Link
      href="/rating"
      className="group flex items-center gap-4 rounded-2xl bg-sidebar p-4 text-white transition-colors hover:bg-sidebar/90 sm:p-5"
    >
      <Trophy className="h-7 w-7 shrink-0 text-accent" aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="block font-display text-lg font-bold">{pick(locale, T.title)}</span>
        <span className="block text-sm text-white/80">
          {pick(locale, T.daysLeft)}: {daysLeft()}
        </span>
      </span>
      <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}
