import { describe, it, expect } from "vitest";
import { clean, label, sortAll } from "../../../lib/test-helpers";
import { combinationSum } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[2,3,6,7],7], expected: [[2,2,3],[7]] },
  { input: [[2,3,5],8], expected: [[2,2,2,2],[2,3,3],[3,5]] },
  { input: [[2],1], expected: [] },
  { input: [[1],2], expected: [[1,1]] },
];

describe("092. Combination Sum", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("combinationSum", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof combinationSum>;
      const result = clean(combinationSum(...args));
      expect(sortAll(result)).toEqual(sortAll(expected as typeof result));
    });
  });
});
