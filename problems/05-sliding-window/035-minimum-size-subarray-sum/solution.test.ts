import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { minSubArrayLen } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [7,[2,3,1,2,4,3]], expected: 2 },
  { input: [4,[1,4,4]], expected: 1 },
  { input: [11,[1,1,1,1,1,1,1,1]], expected: 0 },
  { input: [15,[1,2,3,4,5]], expected: 5 },
];

describe("035. Minimum Size Subarray Sum", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("minSubArrayLen", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof minSubArrayLen>;
      const result = clean(minSubArrayLen(...args));
      expect(result).toEqual(expected);
    });
  });
});
