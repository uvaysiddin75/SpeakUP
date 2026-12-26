import { getTranslations, setRequestLocale } from "next-intl/server";
import { PlacementTest } from "@/components/placement/placement-test";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "placement" });
  return { title: t("title") };
}

export default async function PlacementPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PlacementTest />;
}
