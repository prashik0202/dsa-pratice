import { describe, it, expect } from "vitest";
import { clean, label, sortOuter } from "../../../lib/test-helpers";
import { merge } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[[1,3],[2,6],[8,10],[15,18]]], expected: [[1,6],[8,10],[15,18]] },
  { input: [[[1,4],[4,5]]], expected: [[1,5]] },
  { input: [[[1,4],[0,4]]], expected: [[0,4]] },
  { input: [[[1,4],[2,3]]], expected: [[1,4]] },
  { input: [[[4,7],[1,4]]], expected: [[1,7]] },
];

describe("047. Merge Intervals", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("merge", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof merge>;
      const result = clean(merge(...args));
      expect(sortOuter(result)).toEqual(sortOuter(expected as typeof result));
    });
  });
});
