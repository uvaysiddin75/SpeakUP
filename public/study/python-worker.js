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

const ready = loadPyodide({ indexURL: "/pyodide/" }).then((py) => {
  py.runPython(RUNNER);
  self.postMessage({ type: "ready" });
  return py;
});
ready.catch((error) => self.postMessage({ type: "failed", message: String(error) }));

self.onmessage = async ({ data }) => {
  const py = await ready;
  const run = py.globals.get("__run");
  self.postMessage({ type: "started", id: data.id });
  const results = data.inputs.map((stdin) => {
    const proxy = run(data.code, stdin, data.show);
    const [output, error, kind, line] = proxy.toJs();
    proxy.destroy();
    return { output: output.slice(0, MAX_OUTPUT), error: error ?? null, kind: kind ?? null, line };
  });
  run.destroy();
  self.postMessage({ type: "done", id: data.id, results });
};
