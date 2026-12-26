import { say, type Block, type CourseLanguage } from "@/data/study";
import { highlight } from "@/components/study/highlight";
import { GitTerminal } from "@/components/study/git-terminal";
import { ShopTables } from "@/components/study/shop-tables";
import { SqlExample } from "@/components/study/sql";
import { PythonExample } from "@/components/study/python-example";
import { PageExample } from "@/components/study/page-example";
import { Widget } from "@/components/study/widgets";

/** The teaching part of a lesson. `code` in backticks inside a text is shown as code. */
export function Blocks({ blocks, locale, language }: { blocks: readonly Block[]; locale: string; language?: CourseLanguage }) {
  return (
    <div className="space-y-5 text-[1.0625rem] leading-relaxed">
      {language === "sql" ? <ShopTables /> : null}
      {blocks.map((block, index) => {
        if ("h" in block) {
          return (
            <h2 key={index} className="pt-3 font-display text-xl font-bold leading-snug">
              {say(locale, block.h)}
            </h2>
          );
        }
        if ("p" in block) return <Prose key={index} text={say(locale, block.p)} />;
        if ("note" in block) {
          return (
            <div key={index} className="rounded-xl bg-accent/20 px-5 py-4">
              <Prose text={say(locale, block.note)} />
            </div>
          );
        }
        if ("widget" in block) return <Widget key={index} name={block.widget} />;
        if ("terminal" in block) return <GitTerminal key={index} setup={block.terminal} />;
        if (language === "sql") return <SqlExample key={index} code={block.code} />;
        if (language === "python") return <PythonExample key={index} code={block.code} />;
        if (language === "page" || language === "js") {
          return <PageExample key={index} code={block.code} language={language} />;
        }
        return (
          <pre key={index} className="code-surface overflow-x-auto rounded-xl p-4">
            {highlight(block.code, language ?? "page")}
          </pre>
        );
      })}
    </div>
  );
}

export function Prose({ text }: { text: string }) {
  return (
    <p className="max-w-[68ch] whitespace-pre-line">
      {text.split(/`([^`]+)`/).map((part, index) =>
        index % 2 ? (
          <code key={index} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.92em]">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </p>
  );
}
