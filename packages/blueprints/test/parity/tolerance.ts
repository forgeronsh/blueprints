/**
 * The TypeScript reference draws with V8's `Math.sin` and `Math.cos`; the Rust core with `libm`.
 * Both are correctly rounded to within one unit in the last place, and V8's own results differ by
 * that much between platforms (FMA contraction on arm64), so two numbers that differ only by
 * rounding are the same number here. Everything that is not a trig result still has to be equal:
 * the tolerance is a few units in the last place, far below any pixel.
 */
const REL = 1e-12;

export function close(a: number, b: number): boolean {
  if (Object.is(a, b) || a === b) return true;
  if (Number.isNaN(a) && Number.isNaN(b)) return true;
  return Math.abs(a - b) <= REL * Math.max(1, Math.abs(a), Math.abs(b));
}

/** Two rows of comma and bar separated numbers (the village suite's `painted`) are equal. */
export function closeRow(a: string | undefined, b: string | undefined): boolean {
  if (a === b) return true;
  if (a === undefined || b === undefined) return false;
  const x = a.split(/[,|]/);
  const y = b.split(/[,|]/);
  if (x.length !== y.length) return false;
  return x.every((s, i) => {
    const t = y[i] as string;
    if (s === t) return true;
    const m = Number(s);
    const n = Number(t);
    return !Number.isNaN(m) && !Number.isNaN(n) && s !== "" && t !== "" && close(m, n);
  });
}
