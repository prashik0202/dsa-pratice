import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { findPeakElement } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3,1]], expected: null },
  { input: [[1,2,1,3,5,6,4]], expected: null },
  { input: [[1]], expected: null },
  { input: [[2,1]], expected: null },
  { input: [[1,2]], expected: null },
  { input: [[3,4,3,2,1]], expected: null },
];

describe("054. Find Peak Element", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("findPeakElement", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof findPeakElement>;
      const result = findPeakElement(...args);
      const nums = input[0] as number[];
      const at = (i: number) => (i < 0 || i >= nums.length ? -Infinity : nums[i]);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThan(nums.length);
      expect(nums[result]).toBeGreaterThan(at(result - 1));
      expect(nums[result]).toBeGreaterThan(at(result + 1));
    });
  });
});
