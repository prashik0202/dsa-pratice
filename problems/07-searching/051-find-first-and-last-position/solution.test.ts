import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { searchRange } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[5,7,7,8,8,10],8], expected: [3,4] },
  { input: [[5,7,7,8,8,10],6], expected: [-1,-1] },
  { input: [[],0], expected: [-1,-1] },
  { input: [[1],1], expected: [0,0] },
  { input: [[2,2,2,2],2], expected: [0,3] },
];

describe("051. Find First and Last Position of Element in Sorted Array", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("searchRange", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof searchRange>;
      const result = clean(searchRange(...args));
      expect(result).toEqual(expected);
    });
  });
});
