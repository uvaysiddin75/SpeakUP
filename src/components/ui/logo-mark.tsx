import { cn } from "@/lib/utils";

const BARS = [
  { x: 12.5, height: 8 },
  { x: 21, height: 15 },
  { x: 29.5, height: 23 },
];

/** The sign of SpeakUp: a voice that grows inside a speech bubble. The bars rise when it appears and on hover. */
export function LogoMark({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("logo-mark shrink-0", className)} aria-hidden>
      <path
        d="M14 3h20a11 11 0 0 1 11 11v16a11 11 0 0 1-11 11H16.5L6.2 46.3A2 2 0 0 1 3 44.7V14A11 11 0 0 1 14 3z"
        className={inverted ? "fill-accent" : "fill-primary"}
      />
      {BARS.map(({ x, height }, index) => (
        <rect
          key={x}
          x={x}
          y={22 - height / 2}
          width={6}
          height={height}
          rx={3}
          style={{ "--bar": index } as React.CSSProperties}
          className={
            index === 2
              ? inverted
                ? "fill-white"
                : "fill-accent"
              : inverted
                ? "fill-accent-foreground"
                : "fill-primary-foreground"
          }
        />
      ))}
    </svg>
  );
}
