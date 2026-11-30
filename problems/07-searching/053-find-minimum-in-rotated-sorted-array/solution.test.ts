import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { findMin } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[3,4,5,1,2]], expected: 1 },
  { input: [[4,5,6,7,0,1,2]], expected: 0 },
  { input: [[11,13,15,17]], expected: 11 },
  { input: [[2,1]], expected: 1 },
  { input: [[1]], expected: 1 },
];

describe("053. Find Minimum in Rotated Sorted Array", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("findMin", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof findMin>;
      const result = clean(findMin(...args));
      expect(result).toEqual(expected);
    });
  });
});
