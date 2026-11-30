import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { towerOfHanoi } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [1], expected: null },
  { input: [2], expected: null },
  { input: [3], expected: null },
  { input: [5], expected: null },
  { input: [10], expected: null },
];

describe("088. Tower of Hanoi", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("towerOfHanoi", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof towerOfHanoi>;
      const result = towerOfHanoi(...args);
      const n = input[0] as number;
      const start = Array.from({ length: n }, (_, d) => n - d);
      const pegs: Record<string, number[]> = { A: [...start], B: [], C: [] };
      expect(result.length, "number of moves").toBe(2 ** n - 1);
      result.forEach(([from, to], step) => {
        const disk = pegs[from]?.pop();
        expect(disk, `move #${step + 1} ${from}->${to}: peg ${from} is empty`).toBeDefined();
        const top = pegs[to]?.at(-1);
        if (top !== undefined) expect(disk!, `move #${step + 1}: disk ${disk} placed on smaller disk ${top}`).toBeLessThan(top);
        pegs[to].push(disk!);
      });
      expect(pegs.C, "all disks should end on peg C").toEqual(start);
    });
  });
});
