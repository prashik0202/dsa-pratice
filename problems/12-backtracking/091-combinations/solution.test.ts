import { describe, it, expect } from "vitest";
import { clean, label, sortAll } from "../../../lib/test-helpers";
import { combine } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [4,2], expected: [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]] },
  { input: [1,1], expected: [[1]] },
  { input: [3,3], expected: [[1,2,3]] },
  { input: [3,1], expected: [[1],[2],[3]] },
];

describe("091. Combinations", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("combine", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof combine>;
      const result = clean(combine(...args));
      expect(sortAll(result)).toEqual(sortAll(expected as typeof result));
    });
  });
});
