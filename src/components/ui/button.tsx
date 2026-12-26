"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold",
    "transition-[transform,box-shadow,background-color,border-color] duration-100 ease-out",
    "disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "active:translate-y-[3px] active:shadow-none",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-[0_3px_0_0_var(--primary-edge)] hover:bg-primary-hover",
        accent:
          "bg-accent text-accent-foreground shadow-[0_3px_0_0_var(--accent-edge)] hover:bg-accent-hover",
        secondary:
          "bg-secondary text-secondary-foreground shadow-[0_3px_0_0_var(--secondary-edge)] hover:opacity-95",
        success: "bg-success text-white shadow-[0_3px_0_0_var(--success-edge)] dark:text-[#06291a] hover:opacity-90",
        outline:
          "border-2 border-border bg-card shadow-[0_3px_0_0_var(--border)] hover:bg-muted",
        ghost: "hover:bg-muted active:translate-y-0",
        danger: "bg-danger text-white shadow-[0_3px_0_0_var(--danger-edge)] dark:text-[#3a0713] hover:opacity-90",
      },
      size: {
        sm: "h-9 px-3",
        md: "h-11 px-4",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      type = "button",
      loading = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? (
          <>
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
              aria-hidden
            />
            <span>Loading…</span>
          </>
        ) : (
          children
        )}
      </Comp>
    );
  },
);

Button.displayName = "Button";

export { buttonVariants };
