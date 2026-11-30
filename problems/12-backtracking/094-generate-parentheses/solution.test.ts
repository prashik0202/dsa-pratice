import { describe, it, expect } from "vitest";
import { clean, label, sortAll } from "../../../lib/test-helpers";
import { generateParenthesis } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [3], expected: ["((()))","(()())","(())()","()(())","()()()"] },
  { input: [1], expected: ["()"] },
  { input: [2], expected: ["(())","()()"] },
];

describe("094. Generate Parentheses", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("generateParenthesis", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof generateParenthesis>;
      const result = clean(generateParenthesis(...args));
      expect(sortAll(result)).toEqual(sortAll(expected as typeof result));
    });
  });
});
