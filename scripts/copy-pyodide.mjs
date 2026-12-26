// Python for the browser (~13 MB) is copied out of node_modules at build time, so it isn't kept in git.
import { copyFileSync, mkdirSync } from "node:fs";

const target = new URL("../public/pyodide/", import.meta.url);
mkdirSync(target, { recursive: true });
for (const file of ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"]) {
  copyFileSync(new URL(`../node_modules/pyodide/${file}`, import.meta.url), new URL(file, target));
}
