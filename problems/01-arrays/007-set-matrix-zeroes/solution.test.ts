import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { setZeroes } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[[1,1,1],[1,0,1],[1,1,1]]], expected: [[1,0,1],[0,0,0],[1,0,1]] },
  { input: [[[0,1,2,0],[3,4,5,2],[1,3,1,5]]], expected: [[0,0,0,0],[0,4,5,0],[0,3,1,0]] },
  { input: [[[1]]], expected: [[1]] },
  { input: [[[1,0]]], expected: [[0,0]] },
];

describe("007. Set Matrix Zeroes", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("setZeroes", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof setZeroes>;
      setZeroes(...args);
      expect(clean(args[0])).toEqual(expected);
    });
  });
});
