"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { WidgetName } from "@/data/study/types";
import { passwordStrength } from "@/lib/password-strength";
import { cn } from "@/lib/utils";

/** Small things to try with your own hands inside a lesson. */
export function Widget({ name }: { name: WidgetName }) {
  switch (name) {
    case "line":
      return <Graph kind="line" />;
    case "parabola":
      return <Graph kind="parabola" />;
    case "circle":
      return <UnitCircle />;
    case "password":
      return <PasswordMeter />;
    case "caesar":
      return <Caesar />;
  }
}

function Slider({ label, value, onChange, min, max, step }: { label: string; value: number; onChange: (value: number) => void; min: number; max: number; step: number }) {
  return (
    <label className="grid grid-cols-[4.5rem_1fr] items-center gap-3 text-sm font-semibold tabular-nums">
      <span>
        {label} = {String(value).replace("-", "−")}
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-8 w-full accent-[var(--primary)]"
      />
    </label>
  );
}

const SIZE = 6;
const signed = (value: number, tail = "") =>
  value === 0 ? "" : ` ${value < 0 ? "−" : "+"} ${Math.abs(value) === 1 && tail ? "" : Math.abs(value)}${tail}`;
const first = (value: number, tail: string) =>
  `${value < 0 ? "−" : ""}${Math.abs(value) === 1 ? "" : Math.abs(value)}${tail}`;

export function Graph({ kind }: { kind: "line" | "parabola" }) {
  const t = useTranslations("study");
  const [a, setA] = useState(1);
  const [b, setB] = useState(kind === "line" ? 1 : 0);
  const [c, setC] = useState(-2);
  const f = kind === "line" ? (x: number) => a * x + b : (x: number) => a * x * x + b * x + c;
  const points = Array.from({ length: 121 }, (_, i) => -SIZE + i / 10)
    .map((x) => `${x},${Math.max(-60, Math.min(60, -f(x)))}`)
    .join(" ");
  const formula =
    kind === "line"
      ? a === 0
        ? `y = ${String(b).replace("-", "−")}`
        : `y = ${first(a, "x")}${signed(b)}`
      : a === 0
        ? b === 0
          ? `y = ${String(c).replace("-", "−")}`
          : `y = ${first(b, "x")}${signed(c)}`
        : `y = ${first(a, "x²")}${signed(b, "x")}${signed(c)}`;

  return (
    <figure className="grid gap-5 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 sm:items-center">
      <svg viewBox={`${-SIZE} ${-SIZE} ${2 * SIZE} ${2 * SIZE}`} role="img" aria-label={`${t("graph")}: ${formula}`} className="aspect-square w-full rounded-xl bg-background">
        <g stroke="var(--border)" strokeWidth={0.03}>
          {Array.from({ length: 2 * SIZE - 1 }, (_, i) => i - SIZE + 1).map((n) => (
            <g key={n}>
              <line x1={n} x2={n} y1={-SIZE} y2={SIZE} />
              <line y1={n} y2={n} x1={-SIZE} x2={SIZE} />
            </g>
          ))}
        </g>
        <g stroke="var(--muted-foreground)" strokeWidth={0.06}>
          <line x1={-SIZE} x2={SIZE} y1={0} y2={0} />
          <line x1={0} x2={0} y1={-SIZE} y2={SIZE} />
        </g>
        <g fontSize={0.5} fill="var(--muted-foreground)">
          <text x={0.95} y={0.65} textAnchor="middle">1</text>
          <text x={-0.2} y={-0.85} textAnchor="end">1</text>
          <text x={5.75} y={-0.25} textAnchor="end">x</text>
          <text x={0.25} y={-5.45}>y</text>
        </g>
        <polyline points={points} fill="none" stroke="var(--primary)" strokeWidth={0.14} strokeLinejoin="round" />
      </svg>
      <figcaption className="space-y-3">
        <p className="font-display text-2xl font-bold tabular-nums">{formula}</p>
        <Slider label={kind === "line" ? "k" : "a"} value={a} onChange={setA} min={-3} max={3} step={0.5} />
        <Slider label="b" value={b} onChange={setB} min={-4} max={4} step={0.5} />
        {kind === "parabola" ? <Slider label="c" value={c} onChange={setC} min={-5} max={5} step={0.5} /> : null}
      </figcaption>
    </figure>
  );
}

function UnitCircle() {
  const t = useTranslations("study");
  const [angle, setAngle] = useState(30);
  const radians = (angle * Math.PI) / 180;
  const x = Math.cos(radians);
  const y = Math.sin(radians);
  const show = (value: number) => value.toFixed(2).replace("-", "−").replace("−0.00", "0.00");
  return (
    <figure className="grid gap-5 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 sm:items-center">
      <svg viewBox="-1.35 -1.35 2.7 2.7" role="img" aria-label={`${t("graph")}: ${angle}°`} className="aspect-square w-full rounded-xl bg-background">
        <g stroke="var(--muted-foreground)" strokeWidth={0.012}>
          <line x1={-1.35} x2={1.35} y1={0} y2={0} />
          <line x1={0} x2={0} y1={-1.35} y2={1.35} />
        </g>
        <circle r={1} fill="none" stroke="var(--border)" strokeWidth={0.03} />
        <line x1={0} y1={0} x2={x} y2={-y} stroke="var(--foreground)" strokeWidth={0.02} />
        <line x1={0} y1={0} x2={x} y2={0} stroke="var(--warning)" strokeWidth={0.05} />
        <line x1={x} y1={0} x2={x} y2={-y} stroke="var(--primary)" strokeWidth={0.05} />
        <circle cx={x} cy={-y} r={0.05} fill="var(--foreground)" />
      </svg>
      <figcaption className="space-y-3 font-semibold tabular-nums">
        <p className="text-xl text-primary">sin {angle}° = {show(y)}</p>
        <p className="text-xl text-warning">cos {angle}° = {show(x)}</p>
        <Slider label="α" value={angle} onChange={setAngle} min={0} max={360} step={5} />
      </figcaption>
    </figure>
  );
}

const BARS = ["bg-danger", "bg-danger", "bg-warning", "bg-success", "bg-success"];

export function PasswordMeter({ initial = "" }: { initial?: string }) {
  const t = useTranslations("study.password");
  const [text, setText] = useState(initial);
  const { level, problems, time } = passwordStrength(text);
  return (
    <div className="space-y-4 rounded-2xl border border-border bg-card p-5 text-card-foreground">
      <label className="block text-sm font-medium">
        {t("label")}
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          type="text"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="mt-1.5 h-12 w-full rounded-xl border-2 border-border bg-background px-4 font-mono text-lg outline-none focus:border-primary"
        />
      </label>
      <div className="flex gap-1.5" aria-hidden>
        {BARS.map((color, index) => (
          <span key={index} className={cn("h-2 flex-1 rounded-full", text && index <= level ? BARS[level] : "bg-muted", color && "")} />
        ))}
      </div>
      <div role="status" className="min-h-20 space-y-1 text-sm">
        {text ? (
          <>
            <p className="text-base font-semibold">{t("time", { time: t(`units.${time.unit}`, { count: time.count }) })}</p>
            {problems.map((problem) => (
              <p key={problem} className="text-muted-foreground">{t(`problems.${problem}`)}</p>
            ))}
          </>
        ) : null}
        <p className="text-muted-foreground">{t("private")}</p>
      </div>
    </div>
  );
}

function Caesar() {
  const t = useTranslations("study.caesar");
  const [text, setText] = useState("MEET ME AT NOON");
  const [shift, setShift] = useState(3);
  const secret = text.replace(/[a-z]/gi, (letter) => {
    const base = letter <= "Z" ? 65 : 97;
    return String.fromCharCode(((letter.charCodeAt(0) - base + shift + 26) % 26) + base);
  });
  return (
    <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
      <label className="block text-sm font-medium">
        {t("text")}
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={80}
          className="mt-1.5 h-11 w-full rounded-xl border-2 border-border bg-background px-4 font-mono outline-none focus:border-primary"
        />
      </label>
      <Slider label={t("shift")} value={shift} onChange={setShift} min={0} max={25} step={1} />
      <p className="break-words rounded-xl bg-muted px-4 py-3 font-mono text-lg" role="status">{secret}</p>
    </div>
  );
}
