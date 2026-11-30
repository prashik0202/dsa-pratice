import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { findMaxAverage } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,12,-5,-6,50,3],4], expected: 12.75 },
  { input: [[5],1], expected: 5 },
  { input: [[0,4,0,3,2],1], expected: 4 },
  { input: [[-1],1], expected: -1 },
  { input: [[4,2,1,3,3],2], expected: 3 },
];

describe("032. Maximum Average Subarray I", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("findMaxAverage", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof findMaxAverage>;
      const result = findMaxAverage(...args);
      expect(result).toBeCloseTo(expected as number, 5);
    });
  });
});
