import { say, type Block } from "@/data/study";
import { highlight } from "@/components/study/highlight";
import { PythonExample } from "@/components/study/python-example";
import { PagePreview } from "@/components/study/page-preview";
import { Widget } from "@/components/study/widgets";

/** The teaching part of a lesson. `code` in backticks inside a text is shown as code. */
export function Blocks({ blocks, locale, language }: { blocks: readonly Block[]; locale: string; language: "python" | "page" | null }) {
  return (
    <div className="space-y-5 text-[1.0625rem] leading-relaxed">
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
        if (language === "python") return <PythonExample key={index} code={block.code} />;
        return (
          <div key={index} className="space-y-3">
            <pre className="code-surface overflow-x-auto rounded-xl p-4">{highlight(block.code, "page")}</pre>
            {language === "page" ? <PagePreview html={block.code} /> : null}
          </div>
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
