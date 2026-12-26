import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  const t = useTranslations("home");
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-accent p-8 text-accent-foreground sm:p-10">
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t("ctaTitle")}</h2>
          <p className="mt-2 text-lg">{t("ctaSubtitle")}</p>
        </div>
        <Button asChild size="lg">
          <Link href="/today">{t("startLearning")}</Link>
        </Button>
      </div>
    </section>
  );
}
