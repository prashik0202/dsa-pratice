import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { reverseWords } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["the sky is blue"], expected: "blue is sky the" },
  { input: ["  hello world  "], expected: "world hello" },
  { input: ["a good   example"], expected: "example good a" },
  { input: ["single"], expected: "single" },
];

describe("014. Reverse Words in a String", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("reverseWords", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof reverseWords>;
      const result = clean(reverseWords(...args));
      expect(result).toEqual(expected);
    });
  });
});
