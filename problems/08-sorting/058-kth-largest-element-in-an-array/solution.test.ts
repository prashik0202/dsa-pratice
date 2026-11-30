import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { findKthLargest } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[3,2,1,5,6,4],2], expected: 5 },
  { input: [[3,2,3,1,2,4,5,5,6],4], expected: 4 },
  { input: [[1],1], expected: 1 },
  { input: [[2,1],2], expected: 1 },
  { input: [[-1,-1],2], expected: -1 },
];

describe("058. Kth Largest Element in an Array", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("findKthLargest", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof findKthLargest>;
      const result = clean(findKthLargest(...args));
      expect(result).toEqual(expected);
    });
  });
});
