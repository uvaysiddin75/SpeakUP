/** "3/4", "0,75" and "−2" are all fine. */
export function readNumber(text: string) {
  const clean = text.replace(/\s/g, "").replace(/,/g, ".").replace(/[−–]/g, "-");
  const fraction = clean.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (fraction) return Number(fraction[1]) / Number(fraction[2]);
  return /^-?\d*\.?\d+$/.test(clean) ? Number(clean) : NaN;
}
