import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { longestConsecutive } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[100,4,200,1,3,2]], expected: 4 },
  { input: [[0,3,7,2,5,8,4,6,0,1]], expected: 9 },
  { input: [[]], expected: 0 },
  { input: [[1,2,0,1]], expected: 3 },
  { input: [[9]], expected: 1 },
];

describe("023. Longest Consecutive Sequence", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("longestConsecutive", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof longestConsecutive>;
      const result = clean(longestConsecutive(...args));
      expect(result).toEqual(expected);
    });
  });
});
