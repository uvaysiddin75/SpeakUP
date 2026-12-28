"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Dices, Download } from "lucide-react";
import { drawEmblem, FRAMES, PALETTES, PATTERNS, SIGNS, type Emblem } from "@/components/profile/emblem";
import { PART_NAMES, pick, T } from "@/components/profile/texts";
import { Button } from "@/components/ui/button";
import { PHOTO_LIMIT } from "@/lib/profile";
import { encodePicture } from "@/lib/picture";
import { cn } from "@/lib/utils";

const any = <V,>(list: readonly V[]) => list[Math.floor(Math.random() * list.length)]!;

export function EmblemView({ emblem, size, className }: { emblem: Emblem; size: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const draw = () => ref.current && drawEmblem(ref.current, emblem);
    draw();
    // The letters need the site's display font, which may still be on its way.
    if (emblem.sign === "letters") void document.fonts.load('800 40px "Unbounded Variable"', emblem.letters || "S").then(draw);
  }, [emblem]);
  return <canvas ref={ref} width={size} height={size} className={className} aria-hidden />;
}

function Choice<V extends string>({
  title,
  options,
  value,
  emblem,
  part,
  onChange,
}: {
  title: string;
  options: readonly V[];
  value: V;
  emblem: Emblem;
  part: "frame" | "sign" | "pattern";
  onChange: (value: V) => void;
}) {
  const locale = useLocale();
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === value}
            aria-label={pick(locale, PART_NAMES[option]!)}
            title={pick(locale, PART_NAMES[option]!)}
            onClick={() => onChange(option)}
            className={cn(
              "rounded-xl border-2 p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              option === value ? "border-primary" : "border-transparent hover:border-border",
            )}
          >
            <EmblemView emblem={{ ...emblem, [part]: option }} size={88} className="h-11 w-11" />
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Makes a personal emblem and gives it back as a square picture. */
export function EmblemMaker({ name, busy, onUse }: { name: string; busy: boolean; onUse: (picture: Blob, emblem: Emblem) => void }) {
  const locale = useLocale();
  const t = (key: keyof typeof T) => pick(locale, T[key]);
  const [emblem, setEmblem] = useState<Emblem>({
    frame: "bubble",
    sign: "letters",
    pattern: "rays",
    palette: 0,
    letters: name
      .split(/\s+/)
      .map((part) => Array.from(part)[0] ?? "")
      .join("")
      .slice(0, 2),
  });
  const change = (part: Partial<Emblem>) => setEmblem((old) => ({ ...old, ...part }));

  const draw = (size: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    drawEmblem(canvas, emblem);
    return canvas;
  };

  async function use() {
    // The profile photo is round, so the emblem gets a coloured ground and some room at the edges.
    const canvas = document.createElement("canvas");
    canvas.width = 384;
    canvas.height = 384;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = PALETTES[emblem.palette]![1];
    ctx.fillRect(0, 0, 384, 384);
    ctx.drawImage(draw(512), 58, 58, 268, 268);
    const picture = await encodePicture(canvas, PHOTO_LIMIT.avatar);
    if (picture) onUse(picture, emblem);
  }

  function download() {
    draw(1024).toBlob((blob) => {
      if (!blob) return;
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "speakup-emblem.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
    }, "image/png");
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-5">
        <EmblemView emblem={emblem} size={360} className="h-36 w-36" />
        <div className="flex flex-col items-start gap-2">
          <Button onClick={use} loading={busy}>
            {t("useEmblem")}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              change({ frame: any(FRAMES), sign: any(SIGNS), pattern: any(PATTERNS), palette: any(PALETTES.map((_, i) => i)) })
            }
          >
            <Dices className="h-4 w-4" aria-hidden />
            {t("surprise")}
          </Button>
          <Button variant="ghost" size="sm" onClick={download}>
            <Download className="h-4 w-4" aria-hidden />
            {t("download")}
          </Button>
        </div>
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">{t("colours")}</legend>
        <div className="flex flex-wrap gap-2">
          {PALETTES.map(([main, second], index) => (
            <button
              key={main}
              type="button"
              aria-pressed={index === emblem.palette}
              aria-label={`${t("colours")} ${index + 1}`}
              onClick={() => change({ palette: index })}
              className={cn(
                "h-10 w-10 rounded-full border-2 ring-offset-2 ring-offset-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                index === emblem.palette ? "border-foreground" : "border-border",
              )}
              style={{ background: `linear-gradient(135deg, ${main} 50%, ${second} 50%)` }}
            />
          ))}
        </div>
      </fieldset>
      <Choice title={t("sign")} options={SIGNS} value={emblem.sign} emblem={emblem} part="sign" onChange={(sign) => change({ sign })} />
      {emblem.sign === "letters" ? (
        <label className="flex items-center gap-3 text-sm font-medium">
          {t("letters")}
          <input
            value={emblem.letters}
            maxLength={3}
            onChange={(event) => change({ letters: event.target.value })}
            className="h-11 w-24 rounded-xl border border-border bg-card px-3 text-base uppercase focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          />
        </label>
      ) : null}
      <Choice title={t("frame")} options={FRAMES} value={emblem.frame} emblem={emblem} part="frame" onChange={(frame) => change({ frame })} />
      <Choice title={t("pattern")} options={PATTERNS} value={emblem.pattern} emblem={emblem} part="pattern" onChange={(pattern) => change({ pattern })} />
    </div>
  );
}
