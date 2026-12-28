import type { Metadata } from "next";
import { BadgeCheck } from "lucide-react";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { auth } from "@/auth";
import { CertificateView } from "@/components/certificate/certificate-view";
import { subjectName } from "@/components/certificate/subject-name";
import { T } from "@/components/certificate/texts";
import { findCourse, say } from "@/data/study";
import { formatDate } from "@/lib/format";
import { siteUrl } from "@/lib/site-url";
import { findCertificate } from "@/services/certificate-service";

type Props = { params: Promise<{ locale: string; code: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, code } = await params;
  const certificate = await findCertificate(code);
  // A person's name stays out of search engines.
  return certificate
    ? { title: `${say(locale, T.paper)}: ${subjectName(locale, certificate.subject)}`, robots: { index: false } }
    : {};
}

export default async function CertificatePage({ params }: Props) {
  const { locale, code } = await params;
  setRequestLocale(locale);
  const [certificate, session] = await Promise.all([findCertificate(code), auth()]);
  if (!certificate) notFound();
  const t = (key: keyof typeof T) => say(locale, T[key]);
  const { subject, name, lessons, date } = certificate;
  const isCourse = Boolean(findCourse(subject));
  const url = `${siteUrl(await headers())}/${locale}/certificate/${code}`;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10">
      <div className="mb-6 flex gap-3">
        <BadgeCheck className="mt-0.5 h-7 w-7 shrink-0 text-success" aria-hidden />
        <div>
          <h1 className="font-display text-2xl font-bold">{t("real")}</h1>
          <p className="mt-1 text-muted-foreground">{t("realText")}</p>
        </div>
      </div>
      <CertificateView
        key={name}
        url={url}
        subject={subject}
        mine={session?.user?.id === certificate.userId}
        paper={{
          title: t("paper"),
          given: t("given"),
          name,
          reason: t(isCourse ? "forCourse" : "forTest"),
          subject: subjectName(locale, subject),
          details: isCourse ? `${t("lessons")}: ${lessons}` : "",
          dateLabel: t("date"),
          date: formatDate(date, locale),
          author: t("author"),
          checkLabel: t("check"),
          link: url.replace(/^https?:\/\//, ""),
          note: t("note"),
        }}
      />
    </div>
  );
}
