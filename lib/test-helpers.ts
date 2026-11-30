/** Compare two values for sorting: numbers numerically, everything else by JSON. */
function cmp(a: unknown, b: unknown): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  const x = JSON.stringify(a);
  const y = JSON.stringify(b);
  return x < y ? -1 : x > y ? 1 : 0;
}

/** Sort only the outer array (inner order matters, e.g. permutations). */
export function sortOuter<T>(arr: T[]): T[] {
  return [...arr].sort(cmp);
}

/** Sort inner arrays and then the outer array (order nowhere matters, e.g. subsets). */
export function sortAll<T>(arr: T[]): T[] {
  return [...arr].map((x) => (Array.isArray(x) ? sortAll(x) : x)).sort(cmp) as T[];
}

/** Run a LeetCode-style design problem: ["MinStack","push",...] with [[],[1],...]. */
export function runDesign(
  Ctor: new (...args: any[]) => any,
  ops: string[],
  args: unknown[][],
): unknown[] {
  let obj: any = null;
  return ops.map((op, i) => {
    if (i === 0) {
      obj = new Ctor(...args[0]);
      return null;
    }
    const res = obj[op](...args[i]);
    return res === undefined ? null : res;
  });
}

/** Deep-replace -0 with 0 so `toEqual` doesn't fail on harmless sign-of-zero differences. */
export function clean<T>(value: T): T {
  if (typeof value === "number") return (Object.is(value, -0) ? 0 : value) as T;
  if (Array.isArray(value)) return value.map(clean) as T;
  return value;
}

/** Short readable test name: fnName([1,2,3], 4) — truncated if long. */
export function label(fn: string, input: unknown[], max = 90): string {
  const s = `${fn}(${input.map((x) => JSON.stringify(x)).join(", ")})`;
  return s.length > max ? s.slice(0, max - 1) + "…" : s;
}
