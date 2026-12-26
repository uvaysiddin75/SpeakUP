import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { SqlTable } from "@/components/study/sql-table";
import { SHOP } from "@/data/study/shop";

/** The whole practice database. It stays at hand in every SQL lesson. */
export function ShopTables({ open }: { open?: boolean }) {
  const t = useTranslations("study.sql");
  return (
    <details open={open} className="group rounded-2xl bg-primary/8 p-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold">
        {t("tables")}
        <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="mt-4 grid gap-3">
        {SHOP.map((table) => (
          <SqlTable key={table.name} caption={table.name} columns={table.columns.map(([name]) => name)} rows={table.rows} />
        ))}
      </div>
    </details>
  );
}
