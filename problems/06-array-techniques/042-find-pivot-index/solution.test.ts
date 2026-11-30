import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { pivotIndex } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,7,3,6,5,6]], expected: 3 },
  { input: [[1,2,3]], expected: -1 },
  { input: [[2,1,-1]], expected: 0 },
  { input: [[0]], expected: 0 },
  { input: [[-1,-1,0,1,1,0]], expected: 5 },
];

describe("042. Find Pivot Index", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("pivotIndex", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof pivotIndex>;
      const result = clean(pivotIndex(...args));
      expect(result).toEqual(expected);
    });
  });
});
