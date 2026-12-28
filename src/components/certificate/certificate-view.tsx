"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Download, ImageDown, Send } from "lucide-react";
import { drawCertificate, loadFonts, PAPER, pictureToPdf, type Paper } from "@/components/certificate/draw";
import { CertificateNameForm } from "@/components/certificate/name-form";
import { T } from "@/components/certificate/texts";
import { pick } from "@/components/profile/texts";
import { Button } from "@/components/ui/button";

const SCALE = 2;

function save(blob: Blob, name: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

export function CertificateView({
  paper,
  url,
  subject,
  mine,
}: {
  paper: Paper;
  url: string;
  subject: string;
  mine: boolean;
}) {
  const locale = useLocale();
  const t = (key: keyof typeof T) => pick(locale, T[key]);
  const ref = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const [fixing, setFixing] = useState(false);

  useEffect(() => {
    let current = true;
    const draw = () => current && ref.current && drawCertificate(ref.current, paper);
    draw();
    void loadFonts(paper).then(draw);
    return () => {
      current = false;
    };
  }, [paper]);

  const file = `speakup-${subject}`;
  const picture = (use: (blob: Blob) => void) => ref.current?.toBlob((blob) => blob && use(blob), "image/jpeg", 0.93);

  async function share() {
    try {
      if (navigator.share) return await navigator.share({ title: `SpeakUp: ${paper.subject}`, url });
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Closed by the person, or copying is not allowed.
    }
  }

  return (
    <div>
      <canvas
        ref={ref}
        width={PAPER.width * SCALE}
        height={PAPER.height * SCALE}
        role="img"
        aria-label={`${paper.title}. ${paper.given} ${paper.name} ${paper.reason} ${paper.subject}. ${paper.date}`}
        className="h-auto w-full rounded-lg ring-1 ring-border"
      />
      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          onClick={() =>
            picture(async (blob) =>
              save(
                pictureToPdf(new Uint8Array(await blob.arrayBuffer()), PAPER.width * SCALE, PAPER.height * SCALE),
                `${file}.pdf`,
              ),
            )
          }
        >
          <Download className="h-4 w-4" aria-hidden />
          {t("pdf")}
        </Button>
        <Button variant="outline" onClick={() => picture((blob) => save(blob, `${file}.jpg`))}>
          <ImageDown className="h-4 w-4" aria-hidden />
          {t("picture")}
        </Button>
        <Button variant="outline" onClick={() => void share()}>
          <Send className="h-4 w-4" aria-hidden />
          {t("share")}
        </Button>
        {mine ? (
          <Button variant="ghost" aria-expanded={fixing} onClick={() => setFixing((open) => !open)}>
            {t("fixName")}
          </Button>
        ) : null}
      </div>
      <p role="status" className="mt-2 text-sm font-medium text-success">
        {copied ? t("copied") : ""}
      </p>
      {mine && fixing ? (
        <div className="mt-4 max-w-md">
          <CertificateNameForm subject={subject} name={paper.name} fix onSaved={() => setFixing(false)} />
        </div>
      ) : null}
    </div>
  );
}
