import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { maxProfit } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[7,1,5,3,6,4]], expected: 5 },
  { input: [[7,6,4,3,1]], expected: 0 },
  { input: [[1]], expected: 0 },
  { input: [[2,4,1]], expected: 2 },
  { input: [[3,2,6,5,0,3]], expected: 4 },
  { input: [[1,2]], expected: 1 },
];

describe("001. Best Time to Buy and Sell Stock", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("maxProfit", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof maxProfit>;
      const result = clean(maxProfit(...args));
      expect(result).toEqual(expected);
    });
  });
});
