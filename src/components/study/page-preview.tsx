"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

export type PageTest = { test: string; says: string };

const NO_ANSWER_MS = 4000;

/**
 * Shows the learner's page in a sandbox without access to SpeakUp (no cookies, no parent page)
 * and runs the tests inside it. Mount it with a new key for every run.
 */
export function PagePreview({
  html,
  tests = [],
  onResult,
}: {
  html: string;
  tests?: PageTest[];
  onResult?: (passed: boolean[]) => void;
}) {
  const t = useTranslations("study");
  const frame = useRef<HTMLIFrameElement>(null);
  const report = useRef(onResult);

  useEffect(() => {
    report.current = onResult;
  });

  const count = tests.length;
  useEffect(() => {
    if (!count) return;
    let finished = false;
    const finish = (results: boolean[]) => {
      if (finished) return;
      finished = true;
      report.current?.(results);
    };
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || !Array.isArray(event.data?.studyResults)) return;
      finish(Array.from({ length: count }, (_, i) => event.data.studyResults[i] === true));
    };
    window.addEventListener("message", onMessage);
    const timer = window.setTimeout(() => finish(Array(count).fill(false)), NO_ANSWER_MS);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timer);
    };
  }, [count]);

  const list = JSON.stringify(tests.map(({ test }) => test)).replace(/</g, "\\u003c");
  const checker = count
    ? `<script>addEventListener("load",()=>setTimeout(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],css=(s,p)=>getComputedStyle($(s))[p];parent.postMessage({studyResults:${list}.map(x=>{try{return Boolean(eval(x))}catch{return false}})},"*")},50))</script>`
    : "";

  return (
    <iframe
      ref={frame}
      title={t("preview")}
      sandbox="allow-scripts"
      srcDoc={`<!doctype html><meta name="viewport" content="width=device-width"><style>body{font-family:system-ui,sans-serif}</style>${html}${checker}`}
      className="h-64 w-full resize-y rounded-xl border-2 border-border bg-white"
    />
  );
}
