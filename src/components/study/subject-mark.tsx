import { cn } from "@/lib/utils";

/** One small drawing per subject, all in the same line. */
const DRAWINGS: Record<string, React.ReactNode> = {
  english: (
    <>
      <path d="M10 14h28v18H24l-8 7v-7h-6z" />
      <path d="M17 21h14M17 26h9" />
    </>
  ),
  python: (
    <>
      <path d="M11 13l9 9-9 9" />
      <path d="M24 33h14" />
    </>
  ),
  html: (
    <>
      <path d="M8 11h32v26H8zM8 18h32" />
      <path d="M20 24l-4 4 4 4M28 24l4 4-4 4" />
    </>
  ),
  css: (
    <>
      <path d="M31 8l9 9-17 17-9-9z" />
      <path d="M14 25l9 9c-3 5-8 6-15 5 3-2 2-10 6-14z" />
    </>
  ),
  js: (
    <>
      <path d="M8 11h32v26H8z" />
      <path d="M26 15l-9 11h7l-2 8 9-11h-7z" />
    </>
  ),
  sql: (
    <>
      <path d="M10 13c0-3 6-5 14-5s14 2 14 5-6 5-14 5-14-2-14-5z" />
      <path d="M10 13v22c0 3 6 5 14 5s14-2 14-5V13M10 24c0 3 6 5 14 5s14-2 14-5" />
    </>
  ),
  git: (
    <>
      <path d="M15 14v20M15 28c0-8 18-4 18-10" />
      <circle cx="15" cy="10.5" r="3.5" />
      <circle cx="15" cy="37.5" r="3.5" />
      <circle cx="33" cy="14.5" r="3.5" />
    </>
  ),
  math: (
    <>
      <path d="M10 8v30h30" />
      <path d="M13 13c6 26 16 26 22 0" />
    </>
  ),
  security: (
    <>
      <path d="M24 7l14 5v11c0 9-6 15-14 18-8-3-14-9-14-18V12z" />
      <path d="M18 24l4 4 8-9" />
    </>
  ),
};

export function SubjectMark({ subject, className }: { subject: string; className?: string }) {
  return (
    <span data-subject={subject} className={cn("flex items-center justify-center rounded-2xl bg-primary/10 text-primary", className)}>
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="h-[70%] w-[70%]" aria-hidden>
        {DRAWINGS[subject]}
      </svg>
    </span>
  );
}
