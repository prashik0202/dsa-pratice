import { describe, it, expect } from "vitest";
import { clean, label, sortAll } from "../../../lib/test-helpers";
import { threeSum } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[-1,0,1,2,-1,-4]], expected: [[-1,-1,2],[-1,0,1]] },
  { input: [[0,1,1]], expected: [] },
  { input: [[0,0,0]], expected: [[0,0,0]] },
  { input: [[0,0,0,0]], expected: [[0,0,0]] },
  { input: [[-2,0,1,1,2]], expected: [[-2,0,2],[-2,1,1]] },
];

describe("029. 3Sum", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("threeSum", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof threeSum>;
      const result = clean(threeSum(...args));
      expect(sortAll(result)).toEqual(sortAll(expected as typeof result));
    });
  });
});
