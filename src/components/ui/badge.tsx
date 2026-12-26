import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const variants = {
  default: "bg-muted text-foreground",
  primary: "bg-primary/15 text-primary",
  accent: "bg-accent/35 text-foreground",
  success: "bg-success/15 text-success",
  warning: "bg-warning/35 text-foreground",
  danger: "bg-danger/15 text-danger",
} as const;

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variants;
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
