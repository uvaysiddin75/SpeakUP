"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { explainJsError } from "@/lib/js-errors";
import { cn } from "@/lib/utils";

export type PageTest = { test: string; says: string };

const NO_ANSWER_MS = 5000;
const MAX_LINES = 200;

/** In the JavaScript course an example is either a whole page or only a program. */
export const isPage = (code: string) => code.trimStart().startsWith("<");

/**
 * Runs before the learner's code: what the program prints goes to `logs` and to our page.
 * Everything is inside a function, so the learner can use any names.
 */
const PRELUDE = `<script>(()=>{
const send=(data)=>parent.postMessage(data,"*");
const show=(v,deep)=>{
  if(typeof v==="string")return deep?JSON.stringify(v):v;
  if(typeof v==="bigint")return v+"n";
  if(typeof v==="function")return "function "+(v.name||"");
  if(v===null||typeof v!=="object")return Object.is(v,-0)?"0":String(v);
  if(v instanceof Error)return v.name+": "+v.message;
  if(v instanceof Date)return v.toString();
  if(v instanceof Promise)return "Promise";
  if(v instanceof Node)return "<"+v.nodeName.toLowerCase()+">";
  if(deep>3)return "…";
  if(Array.isArray(v))return "["+v.map(x=>show(x,(deep||0)+1)).join(", ")+"]";
  const pairs=Object.entries(v).map(([k,x])=>k+": "+show(x,(deep||0)+1));
  return pairs.length?"{ "+pairs.join(", ")+" }":"{}";
};
window.logs=[];
const print=(...values)=>{
  const line=values.map(v=>show(v,0)).join(" ");
  logs.push(line);
  if(logs.length<=${MAX_LINES})send({studyLog:line});
};
console.log=console.info=console.warn=console.error=print;
addEventListener("error",e=>{if(e.message)send({studyError:e.message})});
addEventListener("unhandledrejection",e=>send({studyError:"Uncaught "+show(e.reason,0)}));
})()</script>`;

/**
 * Shows the learner's page in a sandbox without access to SpeakUp (no cookies, no parent page)
 * and runs the tests inside it. Mount it with a new key for every run.
 */
export function PagePreview({
  code,
  tests = [],
  onResult,
}: {
  code: string;
  tests?: PageTest[];
  onResult?: (passed: boolean[]) => void;
}) {
  const t = useTranslations("study");
  const frame = useRef<HTMLIFrameElement>(null);
  const report = useRef(onResult);
  const [lines, setLines] = useState<{ text: string; error: boolean }[]>([]);
  const [ran, setRan] = useState(false);
  const page = isPage(code);

  useEffect(() => {
    report.current = onResult;
  });

  const count = tests.length;
  useEffect(() => {
    let finished = count === 0;
    const finish = (results: boolean[]) => {
      if (finished) return;
      finished = true;
      report.current?.(results);
    };
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || !event.data) return;
      const { studyLog, studyError, studyResults } = event.data as Record<string, unknown>;
      if (typeof studyLog === "string" || typeof studyError === "string") {
        const line = { text: String(studyLog ?? studyError), error: studyError !== undefined };
        setLines((old) => (old.length > MAX_LINES ? old : [...old, line]));
      }
      if (Array.isArray(studyResults)) finish(Array.from({ length: count }, (_, i) => studyResults[i] === true));
    };
    window.addEventListener("message", onMessage);
    const timer = window.setTimeout(() => finish(Array(count).fill(false)), NO_ANSWER_MS);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timer);
    };
  }, [count]);

  const quote = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
  const checker = count
    ? `<script>addEventListener("load",()=>setTimeout(async()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],css=(s,p)=>getComputedStyle($(s))[p],source=${quote(code)},__done=[];for(const __test of ${quote(tests.map(({ test }) => test))}){try{__done.push(Boolean(await eval(__test)))}catch{__done.push(false)}}parent.postMessage({studyResults:__done},"*")},50))</script>`
    : "";
  const body = page ? code : `<script>${code.replace(/<\/(script)/gi, "<\\/$1")}\n</script>`;

  return (
    <div className="space-y-3">
      <iframe
        ref={frame}
        title={t("preview")}
        sandbox="allow-scripts"
        onLoad={() => setRan(true)}
        srcDoc={`<!doctype html><meta name="viewport" content="width=device-width"><style>body{font-family:system-ui,sans-serif}</style>${PRELUDE}${body}${checker}`}
        className={
          page ? "h-64 w-full resize-y rounded-xl border-2 border-border bg-white" : "pointer-events-none absolute h-px w-px opacity-0"
        }
        aria-hidden={page ? undefined : true}
        tabIndex={page ? undefined : -1}
      />
      {lines.length > 0 || (!page && ran) ? (
        <div className="code-surface rounded-xl p-4" role="status">
          <p className="mb-1 font-sans text-xs text-white/60">{t(page ? "console" : "output")}</p>
          {lines.length === 0 ? <p className="text-white/60">{t("noOutput")}</p> : null}
          <pre className="max-h-72 overflow-auto whitespace-pre-wrap break-words">
            {lines.map((line, index) => (
              <span key={index} className={cn("block min-h-[1.6em]", line.error && "text-[#ff9db0]")}>
                {line.text}
              </span>
            ))}
          </pre>
          {lines
            .filter((line) => line.error)
            .slice(0, 1)
            .map((line) => {
              const reason = explainJsError(line.text);
              return reason ? (
                <p key={line.text} className="mt-3 font-sans text-sm text-white/85">
                  {t(`jsErrors.${reason}`)}
                </p>
              ) : null;
            })}
        </div>
      ) : null}
    </div>
  );
}
