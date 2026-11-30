import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { frequencySort } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["tree"], expected: null },
  { input: ["cccaaa"], expected: null },
  { input: ["Aabb"], expected: null },
  { input: ["a"], expected: null },
  { input: ["loveleetcode"], expected: null },
];

describe("059. Sort Characters By Frequency", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("frequencySort", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof frequencySort>;
      const result = frequencySort(...args);
      const s = input[0] as string;
      expect([...result].sort().join(""), "must use exactly the same characters").toBe([...s].sort().join(""));
      const groups = result.match(/(.)\1*/gs) ?? [];
      expect(new Set(groups.map((g) => g[0])).size, "same characters must be grouped together").toBe(groups.length);
      for (let j = 1; j < groups.length; j++) expect(groups[j].length).toBeLessThanOrEqual(groups[j - 1].length);
    });
  });
});
