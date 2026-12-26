"use client";

import { BookOpenText, Mail, MessagesSquare, ScanEye, SpellCheck2 } from "lucide-react";
import type { WritingType } from "@/data/writing";
import { Link } from "@/i18n/navigation";
import { useUi } from "@/i18n/ui";
import { cn } from "@/lib/utils";

const TABS: { type: WritingType; label: string; icon: typeof Mail }[] = [
  { type: "messages", label: "Messages and emails", icon: Mail },
  { type: "descriptions", label: "Descriptions", icon: ScanEye },
  { type: "stories", label: "Stories", icon: BookOpenText },
  { type: "opinions", label: "Opinions", icon: MessagesSquare },
  { type: "sentences", label: "Grammar practice", icon: SpellCheck2 },
];

export function WritingTabs({
  current,
  done,
}: {
  current: WritingType;
  done: Record<WritingType, [number, number]>;
}) {
  const u = useUi();
  return (
    <nav aria-label={u("Writing")} className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none]">
      <ul className="flex min-w-max gap-1 border-b-2 border-border">
        {TABS.map(({ type, label, icon: Icon }) => {
          const active = type === current;
          return (
            <li key={type}>
              <Link
                href={`/writing/${type}`}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "-mb-0.5 flex min-h-12 items-center gap-2 rounded-t-xl border-2 px-4 text-sm font-semibold transition-colors",
                  active
                    ? "border-border border-b-background bg-background text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden />
                {u(label)}
                <span className="text-xs font-normal tabular-nums">
                  {done[type][0]}/{done[type][1]}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
