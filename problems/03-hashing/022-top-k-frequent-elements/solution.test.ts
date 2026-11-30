import { describe, it, expect } from "vitest";
import { clean, label, sortAll } from "../../../lib/test-helpers";
import { topKFrequent } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,1,1,2,2,3],2], expected: [1,2] },
  { input: [[1],1], expected: [1] },
  { input: [[4,1,-1,2,-1,2,3],2], expected: [-1,2] },
  { input: [[5,5,5,6,6,7,7,7,7],1], expected: [7] },
];

describe("022. Top K Frequent Elements", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("topKFrequent", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof topKFrequent>;
      const result = clean(topKFrequent(...args));
      expect(sortAll(result)).toEqual(sortAll(expected as typeof result));
    });
  });
});
