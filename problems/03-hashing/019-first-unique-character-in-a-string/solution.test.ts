import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { firstUniqChar } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["leetcode"], expected: 0 },
  { input: ["loveleetcode"], expected: 2 },
  { input: ["aabb"], expected: -1 },
  { input: ["z"], expected: 0 },
  { input: ["dddccdbba"], expected: 8 },
];

describe("019. First Unique Character in a String", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("firstUniqChar", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof firstUniqChar>;
      const result = clean(firstUniqChar(...args));
      expect(result).toEqual(expected);
    });
  });
});
