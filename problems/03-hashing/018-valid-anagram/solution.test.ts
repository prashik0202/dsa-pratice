import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { isAnagram } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["anagram","nagaram"], expected: true },
  { input: ["rat","car"], expected: false },
  { input: ["a","ab"], expected: false },
  { input: ["aacc","ccac"], expected: false },
  { input: ["listen","silent"], expected: true },
];

describe("018. Valid Anagram", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("isAnagram", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof isAnagram>;
      const result = clean(isAnagram(...args));
      expect(result).toEqual(expected);
    });
  });
});
