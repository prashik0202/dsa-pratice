import { describe, it, expect } from "vitest";
import { clean, label, sortAll } from "../../../lib/test-helpers";
import { findAnagrams } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["cbaebabacd","abc"], expected: [0,6] },
  { input: ["abab","ab"], expected: [0,1,2] },
  { input: ["a","ab"], expected: [] },
  { input: ["aaaa","aa"], expected: [0,1,2] },
];

describe("039. Find All Anagrams in a String", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("findAnagrams", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof findAnagrams>;
      const result = clean(findAnagrams(...args));
      expect(sortAll(result)).toEqual(sortAll(expected as typeof result));
    });
  });
});
