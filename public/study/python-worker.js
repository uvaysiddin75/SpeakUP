// Runs the learner's Python in its own thread, so an endless loop never freezes the page.
import { loadPyodide } from "/pyodide/pyodide.mjs";

const MAX_OUTPUT = 20000;

// Each run starts from a clean namespace. `show` prints input() prompts like a real terminal;
// tests leave them out, so only the learner's own print() is compared.
const RUNNER = `
import builtins, io, sys, traceback
def __run(code, stdin, show):
    lines = stdin.split("\\n") if stdin else []
    out = io.StringIO()
    def read(prompt=""):
        if show: out.write(str(prompt))
        if not lines: raise EOFError("no more input")
        line = lines.pop(0)
        if show: out.write(line + "\\n")
        return line
    saved = sys.stdout, sys.stderr, builtins.input
    sys.stdout = sys.stderr = out
    builtins.input = read
    error = kind = None
    line = 0
    try:
        exec(compile(code, "main.py", "exec"), {"__name__": "__main__"})
    except SystemExit:
        pass
    except BaseException as e:
        kind = type(e).__name__
        error = kind + ": " + str(getattr(e, "msg", None) or e)
        line = getattr(e, "lineno", 0) or 0
        for frame in traceback.extract_tb(e.__traceback__):
            if frame.filename == "main.py": line = frame.lineno
    finally:
        sys.stdout, sys.stderr, builtins.input = saved
    return [out.getvalue(), error, kind, line]
`;

// Every script gets a new database in memory (SQLite is a part of Python).
// The answer is the table of the last query.
const SQL_RUNNER = `
import json, sqlite3
def __sql(setup, code):
    db = sqlite3.connect(":memory:", isolation_level=None)
    result = {"columns": None, "rows": [], "changed": 0, "error": None}
    try:
        db.executescript(setup)
        db.execute("PRAGMA foreign_keys = ON")
        before = db.total_changes
        part = ""
        pieces = code.split(";")
        for i, piece in enumerate(pieces):
            part += piece + ";"
            # An unfinished last piece is run too, so that the learner sees the error.
            if not sqlite3.complete_statement(part) and i < len(pieces) - 1: continue
            cursor = db.execute(part)
            part = ""
            if cursor.description:
                result["columns"] = [c[0] for c in cursor.description]
                result["rows"] = [[v if v is None or isinstance(v, (int, float, str)) else str(v) for v in r] for r in cursor.fetchmany(300)]
        result["changed"] = db.total_changes - before
    except sqlite3.Error as e:
        result.update(columns=None, rows=[], error=str(e))
    finally:
        db.close()
    return json.dumps(result)
`;

const ready = loadPyodide({ indexURL: "/pyodide/" }).then((py) => {
  py.runPython(RUNNER);
  py.runPython(SQL_RUNNER);
  self.postMessage({ type: "ready" });
  return py;
});
ready.catch((error) => self.postMessage({ type: "failed", message: String(error) }));

self.onmessage = async ({ data }) => {
  const py = await ready;
  self.postMessage({ type: "started", id: data.id });
  if (data.scripts) {
    const sql = py.globals.get("__sql");
    const results = data.scripts.map(([setup, code]) => JSON.parse(sql(setup, code)));
    sql.destroy();
    self.postMessage({ type: "done", id: data.id, results });
    return;
  }
  const run = py.globals.get("__run");
  const results = data.inputs.map((stdin) => {
    const proxy = run(data.code, stdin, data.show);
    const [output, error, kind, line] = proxy.toJs();
    proxy.destroy();
    return { output: output.slice(0, MAX_OUTPUT), error: error ?? null, kind: kind ?? null, line };
  });
  run.destroy();
  self.postMessage({ type: "done", id: data.id, results });
};
