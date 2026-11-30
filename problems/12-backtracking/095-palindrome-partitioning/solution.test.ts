import { describe, it, expect } from "vitest";
import { clean, label, sortOuter } from "../../../lib/test-helpers";
import { partition } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["aab"], expected: [["a","a","b"],["aa","b"]] },
  { input: ["a"], expected: [["a"]] },
  { input: ["aba"], expected: [["a","b","a"],["aba"]] },
  { input: ["abba"], expected: [["a","b","b","a"],["a","bb","a"],["abba"]] },
];

describe("095. Palindrome Partitioning", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("partition", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof partition>;
      const result = clean(partition(...args));
      expect(sortOuter(result)).toEqual(sortOuter(expected as typeof result));
    });
  });
});
