import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { removeDuplicates } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,1,2]], expected: [1,2] },
  { input: [[0,0,1,1,1,2,2,3,3,4]], expected: [0,1,2,3,4] },
  { input: [[1]], expected: [1] },
  { input: [[1,2,3]], expected: [1,2,3] },
];

describe("026. Remove Duplicates from Sorted Array", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("removeDuplicates", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof removeDuplicates>;
      const result = removeDuplicates(...args);
      const nums = args[0];
      expect(result).toBe((expected as number[]).length);
      expect(nums.slice(0, result)).toEqual(expected);
    });
  });
});
