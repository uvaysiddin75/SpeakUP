import { setRequestLocale } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { translateUi } from "@/i18n/ui";
import { searchContent } from "@/services/search-service";

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const u = (text: string) => translateUi(locale, text);
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : (q ?? "")).trim().slice(0, 60);
  const results = query.length > 1 ? await searchContent(query) : [];

  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-bold tracking-tight">
        {u("Search")}
        {query ? `: ${query}` : ""}
      </h1>
      {results.length === 0 ? (
        <p className="text-muted-foreground">
          {u(query.length > 1 ? "Nothing found. Try another word." : "Type at least two letters.")}
        </p>
      ) : (
        <ul className="space-y-2">
          {results.map((item) => (
            <li key={item.id}>
              <Link href={item.href} className="block">
                <Card className="transition-colors hover:border-primary/40">
                  <CardContent className="flex flex-wrap items-center gap-3 p-4">
                    <Badge variant="primary">{item.level}</Badge>
                    <span className="font-medium">{item.title}</span>
                    {item.note ? (
                      <span className="text-sm text-muted-foreground">{item.note}</span>
                    ) : null}
                    <span className="ml-auto text-xs text-muted-foreground">{u(item.kind)}</span>
                  </CardContent>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
