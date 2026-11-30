import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { maxSubArray } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[-2,1,-3,4,-1,2,1,-5,4]], expected: 6 },
  { input: [[1]], expected: 1 },
  { input: [[5,4,-1,7,8]], expected: 23 },
  { input: [[-3,-1,-2]], expected: -1 },
  { input: [[-2,1]], expected: 1 },
];

describe("044. Maximum Subarray", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("maxSubArray", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof maxSubArray>;
      const result = clean(maxSubArray(...args));
      expect(result).toEqual(expected);
    });
  });
});
