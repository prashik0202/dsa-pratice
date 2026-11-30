import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { spiralOrder } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[[1,2,3],[4,5,6],[7,8,9]]], expected: [1,2,3,6,9,8,7,4,5] },
  { input: [[[1,2,3,4],[5,6,7,8],[9,10,11,12]]], expected: [1,2,3,4,8,12,11,10,9,5,6,7] },
  { input: [[[1]]], expected: [1] },
  { input: [[[1],[2],[3]]], expected: [1,2,3] },
  { input: [[[1,2,3]]], expected: [1,2,3] },
  { input: [[[1,2],[3,4]]], expected: [1,2,4,3] },
];

describe("006. Spiral Matrix", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("spiralOrder", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof spiralOrder>;
      const result = clean(spiralOrder(...args));
      expect(result).toEqual(expected);
    });
  });
});
