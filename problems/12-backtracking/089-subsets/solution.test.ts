import { describe, it, expect } from "vitest";
import { clean, label, sortAll } from "../../../lib/test-helpers";
import { subsets } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3]], expected: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]] },
  { input: [[0]], expected: [[],[0]] },
  { input: [[1,2]], expected: [[],[1],[2],[1,2]] },
];

describe("089. Subsets", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("subsets", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof subsets>;
      const result = clean(subsets(...args));
      expect(sortAll(result)).toEqual(sortAll(expected as typeof result));
    });
  });
});
