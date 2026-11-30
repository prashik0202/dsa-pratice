import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { isSubsequence } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["abc","ahbgdc"], expected: true },
  { input: ["axc","ahbgdc"], expected: false },
  { input: ["","ahbgdc"], expected: true },
  { input: ["b","c"], expected: false },
  { input: ["aaaaaa","bbaaaa"], expected: false },
];

describe("013. Is Subsequence", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("isSubsequence", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof isSubsequence>;
      const result = clean(isSubsequence(...args));
      expect(result).toEqual(expected);
    });
  });
});
