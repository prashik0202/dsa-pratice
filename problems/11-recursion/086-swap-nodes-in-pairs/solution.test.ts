import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { fromArray, toArray } from "../../../lib/list-node";
import { swapPairs } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3,4]], expected: [2,1,4,3] },
  { input: [[]], expected: [] },
  { input: [[1]], expected: [1] },
  { input: [[1,2,3]], expected: [2,1,3] },
];

describe("086. Swap Nodes in Pairs", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("swapPairs", input)}`, () => {
      const listArgs = [0];
      const args = input.map((v, j) =>
        listArgs.includes(j) ? fromArray(v as number[]) : structuredClone(v),
      ) as Parameters<typeof swapPairs>;
      const result = toArray(swapPairs(...args));
      expect(result).toEqual(expected);
    });
  });
});
