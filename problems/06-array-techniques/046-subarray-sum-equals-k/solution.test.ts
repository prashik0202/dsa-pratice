import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { subarraySum } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,1,1],2], expected: 2 },
  { input: [[1,2,3],3], expected: 2 },
  { input: [[1,-1,0],0], expected: 3 },
  { input: [[1],0], expected: 0 },
  { input: [[3,4,7,2,-3,1,4,2],7], expected: 4 },
];

describe("046. Subarray Sum Equals K", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("subarraySum", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof subarraySum>;
      const result = clean(subarraySum(...args));
      expect(result).toEqual(expected);
    });
  });
});
