import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useUi } from "@/i18n/ui";

export default function NotFound() {
  const u = useUi();
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-sm font-semibold text-primary">404</p>
      <h1 className="font-display text-3xl font-bold">{u("Page not found")}</h1>
      <p className="max-w-md text-muted-foreground">
        {u("The page you are looking for does not exist or has been moved.")}
      </p>
      <Button asChild>
        <Link href="/">{u("Back to Home")}</Link>
      </Button>
    </div>
  );
}
