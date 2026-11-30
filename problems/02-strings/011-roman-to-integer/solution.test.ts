import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { romanToInt } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["III"], expected: 3 },
  { input: ["LVIII"], expected: 58 },
  { input: ["MCMXCIV"], expected: 1994 },
  { input: ["IV"], expected: 4 },
  { input: ["IX"], expected: 9 },
  { input: ["XL"], expected: 40 },
  { input: ["MMMCMXCIX"], expected: 3999 },
];

describe("011. Roman to Integer", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("romanToInt", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof romanToInt>;
      const result = clean(romanToInt(...args));
      expect(result).toEqual(expected);
    });
  });
});
