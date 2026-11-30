import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { minimumAbsDifference } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[4,2,1,3]], expected: [[1,2],[2,3],[3,4]] },
  { input: [[1,3,6,10,15]], expected: [[1,3]] },
  { input: [[3,8,-10,23,19,-4,-14,27]], expected: [[-14,-10],[19,23],[23,27]] },
];

describe("057. Minimum Absolute Difference", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("minimumAbsDifference", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof minimumAbsDifference>;
      const result = clean(minimumAbsDifference(...args));
      expect(result).toEqual(expected);
    });
  });
});
