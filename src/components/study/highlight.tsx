import type { ReactNode } from "react";

const PATTERNS = {
  python:
    /(#.*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(\d+(?:\.\d+)?)\b|\b(and|as|break|class|continue|def|elif|else|except|False|finally|for|from|if|import|in|is|lambda|None|not|or|pass|return|True|try|while|with)\b/g,
  page: /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/)|("[^"\n]*"|'[^'\n]*')|\b(\d+(?:\.\d+)?)(?=\b|px|rem|em)|(<\/?[a-zA-Z][\w-]*|\/?>|\b(?:const|let|function|return|if|else|for|of|new|true|false)\b)/g,
  js: /(\/\/.*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\b(\d+(?:\.\d+)?)\b|\b(async|await|break|case|catch|class|const|constructor|continue|default|delete|do|else|extends|false|finally|for|function|get|if|in|let|new|null|of|return|super|switch|this|throw|true|try|typeof|undefined|while)\b/g,
  sql: /(--.*)|('(?:''|[^'\n])*')|\b(\d+(?:\.\d+)?)\b|\b(SELECT|DISTINCT|FROM|WHERE|AND|OR|NOT|IN|BETWEEN|LIKE|IS|NULL|ORDER|GROUP|BY|HAVING|ASC|DESC|LIMIT|OFFSET|AS|LEFT|INNER|JOIN|ON|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|DROP|PRIMARY|FOREIGN|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|INTEGER|TEXT|REAL|BEGIN|COMMIT|ROLLBACK|CASE|WHEN|THEN|ELSE|END)\b/gi,
  shell: /((?:^|\s)#.*)|("[^"\n]*"|'[^'\n]*')|(\B--?[a-zA-Z][\w-]*)|\b(git)\b/gm,
} as const;

const COLORS = ["", "code-comment", "code-string", "code-number", "code-word"];

export type CodeLanguage = keyof typeof PATTERNS;

/** Colors the code. Used under the editor and for examples. */
export function highlight(code: string, language: CodeLanguage) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(PATTERNS[language])) {
    const group = [1, 2, 3, 4].find((i) => match[i] !== undefined) ?? 0;
    parts.push(code.slice(last, match.index));
    parts.push(
      <span key={match.index} className={COLORS[group]}>
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }
  parts.push(code.slice(last));
  return parts;
}
