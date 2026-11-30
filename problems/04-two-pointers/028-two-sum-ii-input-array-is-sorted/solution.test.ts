import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { twoSum } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[2,7,11,15],9], expected: [1,2] },
  { input: [[2,3,4],6], expected: [1,3] },
  { input: [[-1,0],-1], expected: [1,2] },
  { input: [[1,2,3,4,4,9,56,90],8], expected: [4,5] },
];

describe("028. Two Sum II - Input Array Is Sorted", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("twoSum", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof twoSum>;
      const result = clean(twoSum(...args));
      expect(result).toEqual(expected);
    });
  });
});
