import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { characterReplacement } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["ABAB",2], expected: 4 },
  { input: ["AABABBA",1], expected: 4 },
  { input: ["AAAA",0], expected: 4 },
  { input: ["ABCDE",1], expected: 2 },
  { input: ["A",0], expected: 1 },
];

describe("037. Longest Repeating Character Replacement", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("characterReplacement", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof characterReplacement>;
      const result = clean(characterReplacement(...args));
      expect(result).toEqual(expected);
    });
  });
});
