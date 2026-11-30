import { describe, it, expect } from "vitest";
import { clean, label, sortAll } from "../../../lib/test-helpers";
import { groupAnagrams } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [["eat","tea","tan","ate","nat","bat"]], expected: [["bat"],["nat","tan"],["ate","eat","tea"]] },
  { input: [[""]], expected: [[""]] },
  { input: [["a"]], expected: [["a"]] },
  { input: [["abc","bca","xyz"]], expected: [["abc","bca"],["xyz"]] },
];

describe("021. Group Anagrams", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("groupAnagrams", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof groupAnagrams>;
      const result = clean(groupAnagrams(...args));
      expect(sortAll(result)).toEqual(sortAll(expected as typeof result));
    });
  });
});
