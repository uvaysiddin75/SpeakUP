import { cn } from "@/lib/utils";

const petals = (count: number, inner: number, outer: number, width: number) =>
  Array.from({ length: count }, (_, i) => ({
    turn: (360 / count) * i,
    d: `M0 ${-inner}C${width} ${-inner - (outer - inner) * 0.35} ${width * 0.7} ${-outer + 4} 0 ${-outer}C${-width * 0.7} ${-outer + 4} ${-width} ${-inner - (outer - inner) * 0.35} 0 ${-inner}Z`,
  }));

const RINGS = [petals(8, 16, 52, 13), petals(16, 66, 104, 13), petals(24, 120, 160, 14), petals(32, 176, 212, 14)];
const CIRCLES = [11, 60, 112, 168, 222];

/** A suzani rosette: the embroidery of Bukhara and Samarkand, drawn in one line. */
export function Suzani({ className }: { className?: string }) {
  return (
    <svg viewBox="-226 -226 452 452" fill="none" stroke="currentColor" strokeWidth={1.4} className={cn("suzani pointer-events-none", className)} aria-hidden>
      {CIRCLES.map((r, index) => (
        <circle key={r} r={r} pathLength={1} style={{ "--ring-index": index } as React.CSSProperties} />
      ))}
      {RINGS.map((ring, index) =>
        ring.map(({ turn, d }) => (
          <path key={`${index}-${turn}`} d={d} transform={`rotate(${turn})`} pathLength={1} style={{ "--ring-index": index } as React.CSSProperties} />
        )),
      )}
    </svg>
  );
}
