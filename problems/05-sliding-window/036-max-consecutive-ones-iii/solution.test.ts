import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { longestOnes } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,1,1,0,0,0,1,1,1,1,0],2], expected: 6 },
  { input: [[0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1],3], expected: 10 },
  { input: [[0,0,0],0], expected: 0 },
  { input: [[1,1,1],0], expected: 3 },
  { input: [[0,0,0],2], expected: 2 },
];

describe("036. Max Consecutive Ones III", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("longestOnes", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof longestOnes>;
      const result = clean(longestOnes(...args));
      expect(result).toEqual(expected);
    });
  });
});
