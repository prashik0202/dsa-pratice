import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { strStr } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["sadbutsad","sad"], expected: 0 },
  { input: ["leetcode","leeto"], expected: -1 },
  { input: ["hello","ll"], expected: 2 },
  { input: ["a","a"], expected: 0 },
  { input: ["mississippi","issip"], expected: 4 },
  { input: ["abc","c"], expected: 2 },
  { input: ["aaa","aaaa"], expected: -1 },
];

describe("012. Find the Index of the First Occurrence in a String", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("strStr", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof strStr>;
      const result = clean(strStr(...args));
      expect(result).toEqual(expected);
    });
  });
});
