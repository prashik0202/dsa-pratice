import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { runningSum } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3,4]], expected: [1,3,6,10] },
  { input: [[1,1,1,1,1]], expected: [1,2,3,4,5] },
  { input: [[3,1,2,10,1]], expected: [3,4,6,16,17] },
  { input: [[5]], expected: [5] },
];

describe("041. Running Sum of 1d Array", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("runningSum", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof runningSum>;
      const result = clean(runningSum(...args));
      expect(result).toEqual(expected);
    });
  });
});
