"use client";

import { useId, useRef, type KeyboardEvent } from "react";
import { highlight, type CodeLanguage } from "@/components/study/highlight";

type CodeEditorProps = {
  value: string;
  onChange: (value: string) => void;
  language: CodeLanguage;
  label: string;
  onRun?: () => void;
};

/** A plain textarea over colored text: works with phone keyboards and screen readers. */
export function CodeEditor({ value, onChange, language, label, onRun }: CodeEditorProps) {
  const id = useId();
  const area = useRef<HTMLTextAreaElement>(null);
  const indent = language === "python" ? "    " : "  ";
  const lines = value.split("\n").length;

  const insert = (text: string) => {
    const element = area.current!;
    // execCommand keeps the browser's own undo working; setRangeText is the fallback.
    if (!document.execCommand("insertText", false, text)) {
      element.setRangeText(text, element.selectionStart, element.selectionEnd, "end");
      onChange(element.value);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      onRun?.();
    } else if (event.key === "Tab" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      insert(indent);
    } else if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      const before = value.slice(0, event.currentTarget.selectionStart);
      const line = before.slice(before.lastIndexOf("\n") + 1);
      const spaces = line.match(/^ */)![0] + (language === "python" && line.trimEnd().endsWith(":") ? indent : "");
      if (spaces) {
        event.preventDefault();
        insert(`\n${spaces}`);
      }
    }
  };

  return (
    <div className="code-surface overflow-x-auto rounded-xl">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="grid min-w-full grid-cols-[auto_1fr]">
        <div aria-hidden className="select-none py-4 pl-3 pr-3 text-right text-white/40">
          {Array.from({ length: lines }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <div className="grid min-w-0 py-4 pr-4 [&>*]:col-start-1 [&>*]:row-start-1">
          <pre aria-hidden className="pointer-events-none whitespace-pre">
            <span>{highlight(value, language)}</span>
            {/* The span is needed: HTML drops a line break right after <pre>. */}
            {" \n"}
          </pre>
          <textarea
            id={id}
            ref={area}
            value={value}
            rows={lines}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            wrap="off"
            className="resize-none overflow-hidden whitespace-pre bg-transparent text-transparent caret-white outline-none"
          />
        </div>
      </div>
    </div>
  );
}
