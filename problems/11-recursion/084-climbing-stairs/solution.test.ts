import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { climbStairs } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [1], expected: 1 },
  { input: [2], expected: 2 },
  { input: [3], expected: 3 },
  { input: [5], expected: 8 },
  { input: [10], expected: 89 },
  { input: [45], expected: 1836311903 },
];

describe("084. Climbing Stairs", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("climbStairs", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof climbStairs>;
      const result = clean(climbStairs(...args));
      expect(result).toEqual(expected);
    });
  });
});
