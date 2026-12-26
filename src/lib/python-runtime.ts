import type { SqlValue } from "@/components/study/sql-table";

export type SqlResult = {
  columns: string[] | null;
  rows: SqlValue[][];
  /** Rows changed by INSERT, UPDATE or DELETE. */
  changed: number;
  error: string | null;
};

export type PythonResult = { output: string; error: string | null; kind: string | null; line: number };

const TIME_LIMIT_MS = 8000;

type Job = {
  // The two kinds of request get their own kind of answer, see runPython and runSql.
  resolve: (results: never[]) => void;
  reject: (reason: "timeout" | "failed") => void;
  timer?: number;
};

let worker: Worker | null = null;
let nextId = 0;
const jobs = new Map<number, Job>();

function stop(reason: "timeout" | "failed") {
  worker?.terminate();
  worker = null;
  for (const job of jobs.values()) {
    window.clearTimeout(job.timer);
    job.reject(reason);
  }
  jobs.clear();
}

function getWorker() {
  if (worker) return worker;
  worker = new Worker("/study/python-worker.js", { type: "module" });
  worker.onerror = () => stop("failed");
  worker.onmessage = ({ data }) => {
    if (data.type === "failed") return stop("failed");
    const job = jobs.get(data.id);
    if (!job) return;
    if (data.type === "started") {
      // The clock starts with the code, not with the first download of Python.
      job.timer = window.setTimeout(() => stop("timeout"), TIME_LIMIT_MS);
    } else if (data.type === "done") {
      window.clearTimeout(job.timer);
      jobs.delete(data.id);
      job.resolve(data.results);
    }
  };
  return worker;
}

function send<Result>(request: object) {
  return new Promise<Result[]>((resolve, reject) => {
    const id = ++nextId;
    jobs.set(id, { resolve, reject });
    getWorker().postMessage({ id, ...request });
  });
}

/** Runs the code once for every input. Rejects with "timeout" or "failed". */
export const runPython = (code: string, inputs: string[], show: boolean) =>
  send<PythonResult>({ code, inputs, show });

/** Runs each [setup, SQL] pair in its own empty database. Rejects like runPython. */
export const runSql = (scripts: (readonly [setup: string, code: string])[]) => send<SqlResult>({ scripts });

export const sameOutput = (a: string, b: string) => tidy(a) === tidy(b);
const tidy = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
