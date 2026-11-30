import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { search } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[4,5,6,7,0,1,2],0], expected: 4 },
  { input: [[4,5,6,7,0,1,2],3], expected: -1 },
  { input: [[1],0], expected: -1 },
  { input: [[1],1], expected: 0 },
  { input: [[3,1],1], expected: 1 },
  { input: [[5,1,3],5], expected: 0 },
  { input: [[6,7,1,2,3,4,5],6], expected: 0 },
];

describe("052. Search in Rotated Sorted Array", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("search", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof search>;
      const result = clean(search(...args));
      expect(result).toEqual(expected);
    });
  });
});
