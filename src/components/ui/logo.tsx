import { Link } from "@/i18n/navigation";
import { LogoMark } from "@/components/ui/logo-mark";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  inverted?: boolean;
}

export function Logo({ className, showText = true, inverted = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("group/logo inline-flex items-center gap-2.5", className)}
      aria-label="SpeakUp home"
    >
      <LogoMark className="h-9 w-9" inverted={inverted} />
      {showText ? (
        <span
          className={cn(
            "font-loud text-base font-bold tracking-tight",
            inverted ? "text-white" : "text-foreground",
          )}
        >
          SpeakUp
        </span>
      ) : null}
    </Link>
  );
}
