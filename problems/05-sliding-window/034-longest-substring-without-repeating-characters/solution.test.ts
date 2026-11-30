import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { lengthOfLongestSubstring } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["abcabcbb"], expected: 3 },
  { input: ["bbbbb"], expected: 1 },
  { input: ["pwwkew"], expected: 3 },
  { input: [""], expected: 0 },
  { input: [" "], expected: 1 },
  { input: ["dvdf"], expected: 3 },
  { input: ["abba"], expected: 2 },
];

describe("034. Longest Substring Without Repeating Characters", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("lengthOfLongestSubstring", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof lengthOfLongestSubstring>;
      const result = clean(lengthOfLongestSubstring(...args));
      expect(result).toEqual(expected);
    });
  });
});
