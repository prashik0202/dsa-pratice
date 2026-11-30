import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { minWindow } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["ADOBECODEBANC","ABC"], expected: "BANC" },
  { input: ["a","a"], expected: "a" },
  { input: ["a","aa"], expected: "" },
  { input: ["ab","b"], expected: "b" },
  { input: ["bba","ab"], expected: "ba" },
  { input: ["aaflslflsldkalskaaa","aaa"], expected: "aaa" },
  { input: ["cabwefgewcwaefgcf","cae"], expected: "cwae" },
];

describe("040. Minimum Window Substring", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("minWindow", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof minWindow>;
      const result = clean(minWindow(...args));
      expect(result).toEqual(expected);
    });
  });
});
