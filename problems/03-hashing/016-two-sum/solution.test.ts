import { describe, it, expect } from "vitest";
import { clean, label, sortAll } from "../../../lib/test-helpers";
import { twoSum } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[2,7,11,15],9], expected: [0,1] },
  { input: [[3,2,4],6], expected: [1,2] },
  { input: [[3,3],6], expected: [0,1] },
  { input: [[-1,-2,-3,-4,-5],-8], expected: [2,4] },
  { input: [[0,4,3,0],0], expected: [0,3] },
];

describe("016. Two Sum", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("twoSum", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof twoSum>;
      const result = clean(twoSum(...args));
      expect(sortAll(result)).toEqual(sortAll(expected as typeof result));
    });
  });
});
