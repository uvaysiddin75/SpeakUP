"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const initials = (name?: string | null) =>
  (name ?? "")
    .split(/\s+/)
    .map((part) => Array.from(part)[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase() || "SU";

/** The learner's photo, or the first letters of the name. */
export function Avatar({ src, name, className }: { src?: string | null; name?: string | null; className?: string }) {
  const [broken, setBroken] = useState<string | null>(null);
  return (
    <span
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-primary font-bold text-primary-foreground",
        className,
      )}
      aria-hidden
    >
      {src && src !== broken ? (
        // The photo needs the sign-in cookie, so next/image cannot fetch it.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" onError={() => setBroken(src)} />
      ) : (
        initials(name)
      )}
    </span>
  );
}
