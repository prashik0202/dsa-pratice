import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { searchInsert } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,3,5,6],5], expected: 2 },
  { input: [[1,3,5,6],2], expected: 1 },
  { input: [[1,3,5,6],7], expected: 4 },
  { input: [[1,3,5,6],0], expected: 0 },
  { input: [[1],1], expected: 0 },
];

describe("049. Search Insert Position", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("searchInsert", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof searchInsert>;
      const result = clean(searchInsert(...args));
      expect(result).toEqual(expected);
    });
  });
});
