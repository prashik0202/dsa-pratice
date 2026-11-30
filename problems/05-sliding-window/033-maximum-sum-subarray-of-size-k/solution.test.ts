import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { maxSumSubarray } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[2,1,5,1,3,2],3], expected: 9 },
  { input: [[2,3,4,1,5],2], expected: 7 },
  { input: [[1,1,1,1],4], expected: 4 },
  { input: [[-1,-2,-3],1], expected: -1 },
  { input: [[5],1], expected: 5 },
  { input: [[4,-1,2,10,-5,3],2], expected: 12 },
];

describe("033. Maximum Sum Subarray of Size K", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("maxSumSubarray", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof maxSumSubarray>;
      const result = clean(maxSumSubarray(...args));
      expect(result).toEqual(expected);
    });
  });
});
