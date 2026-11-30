import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { longestCommonPrefix } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [["flower","flow","flight"]], expected: "fl" },
  { input: [["dog","racecar","car"]], expected: "" },
  { input: [["a"]], expected: "a" },
  { input: [["",""]], expected: "" },
  { input: [["ab","a"]], expected: "a" },
  { input: [["interview","internet","interval"]], expected: "inter" },
];

describe("010. Longest Common Prefix", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("longestCommonPrefix", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof longestCommonPrefix>;
      const result = clean(longestCommonPrefix(...args));
      expect(result).toEqual(expected);
    });
  });
});
