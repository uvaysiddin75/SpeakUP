import { Lock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { cn } from "@/lib/utils";
import { useUi } from "@/i18n/ui";

interface LevelCardProps {
  code: string;
  name: string;
  description: string;
  topicsLabel: string;
  href: string;
  progress?: number;
  locked?: boolean;
  lockedLabel?: string;
  className?: string;
}

export function LevelCard({
  code,
  name,
  description,
  topicsLabel,
  href,
  progress = 0,
  locked = false,
  lockedLabel,
  className,
}: LevelCardProps) {
  const u = useUi();
  return (
    <Link
      href={href}
      data-level={code.toLowerCase()}
      className={cn("group block h-full", locked && "opacity-70", className)}
    >
      <Card
        interactive
        className="h-full transition-all duration-200 hover:-translate-y-1.5 hover:border-primary/40"
      >
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <Badge variant="primary" className="card-icon">
              {code}
            </Badge>
            {locked ? (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Lock className="h-3.5 w-3.5" aria-hidden />
                {lockedLabel}
              </span>
            ) : (
              <span className="text-xs text-muted-foreground">{topicsLabel}</span>
            )}
          </div>
          <CardTitle className="mt-2 transition-colors group-hover:text-primary">
            {name}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <ProgressBar value={progress} label={u("Progress")} />
        </CardContent>
      </Card>
    </Link>
  );
}
