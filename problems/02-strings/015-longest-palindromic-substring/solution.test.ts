import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { longestPalindrome } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["babad"], expected: 3 },
  { input: ["cbbd"], expected: 2 },
  { input: ["a"], expected: 1 },
  { input: ["ac"], expected: 1 },
  { input: ["forgeeksskeegfor"], expected: 10 },
  { input: ["racecar"], expected: 7 },
  { input: ["abacdfgdcaba"], expected: 3 },
];

describe("015. Longest Palindromic Substring", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("longestPalindrome", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof longestPalindrome>;
      const result = longestPalindrome(...args);
      expect(result.length).toBe(expected);
      expect(input[0]).toContain(result);
      expect([...result].reverse().join("")).toBe(result);
    });
  });
});
