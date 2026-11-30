import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { isValid } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["()"], expected: true },
  { input: ["()[]{}"], expected: true },
  { input: ["(]"], expected: false },
  { input: ["([])"], expected: true },
  { input: ["([)]"], expected: false },
  { input: ["{[]}"], expected: true },
  { input: ["("], expected: false },
  { input: ["]"], expected: false },
];

describe("062. Valid Parentheses", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("isValid", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof isValid>;
      const result = clean(isValid(...args));
      expect(result).toEqual(expected);
    });
  });
});
