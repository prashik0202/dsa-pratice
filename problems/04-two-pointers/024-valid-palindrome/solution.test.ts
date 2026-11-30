import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { isPalindrome } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["A man, a plan, a canal: Panama"], expected: true },
  { input: ["race a car"], expected: false },
  { input: [" "], expected: true },
  { input: ["0P"], expected: false },
  { input: ["ab_a"], expected: true },
];

describe("024. Valid Palindrome", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("isPalindrome", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof isPalindrome>;
      const result = clean(isPalindrome(...args));
      expect(result).toEqual(expected);
    });
  });
});
