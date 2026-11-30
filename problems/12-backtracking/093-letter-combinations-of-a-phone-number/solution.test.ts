import { describe, it, expect } from "vitest";
import { clean, label, sortAll } from "../../../lib/test-helpers";
import { letterCombinations } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["23"], expected: ["ad","ae","af","bd","be","bf","cd","ce","cf"] },
  { input: [""], expected: [] },
  { input: ["2"], expected: ["a","b","c"] },
  { input: ["79"], expected: ["pw","px","py","pz","qw","qx","qy","qz","rw","rx","ry","rz","sw","sx","sy","sz"] },
];

describe("093. Letter Combinations of a Phone Number", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("letterCombinations", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof letterCombinations>;
      const result = clean(letterCombinations(...args));
      expect(sortAll(result)).toEqual(sortAll(expected as typeof result));
    });
  });
});
