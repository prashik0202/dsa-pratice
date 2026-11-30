import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { checkInclusion } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["ab","eidbaooo"], expected: true },
  { input: ["ab","eidboaoo"], expected: false },
  { input: ["adc","dcda"], expected: true },
  { input: ["abc","ab"], expected: false },
  { input: ["a","a"], expected: true },
];

describe("038. Permutation in String", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("checkInclusion", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof checkInclusion>;
      const result = clean(checkInclusion(...args));
      expect(result).toEqual(expected);
    });
  });
});
