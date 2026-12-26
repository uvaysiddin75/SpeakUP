/** Messages differ a little between browsers, so a few words are enough. */
const REASONS = [
  [/is not defined|can't find variable/i, "name"],
  [/assignment to constant|read-?only|invalid assignment to const/i, "constant"],
  [/is not a function/i, "call"],
  [/of (undefined|null)|is (undefined|null)|null is not an object|undefined is not an object/i, "empty"],
  [/already been declared|redeclaration/i, "twice"],
  [/await is only valid/i, "await"],
  [/syntaxerror|unexpected|missing|unterminated|invalid or/i, "syntax"],
] as const;

export type JsErrorReason = (typeof REASONS)[number][1];

export function explainJsError(message: string): JsErrorReason | null {
  return REASONS.find(([pattern]) => pattern.test(message))?.[1] ?? null;
}
