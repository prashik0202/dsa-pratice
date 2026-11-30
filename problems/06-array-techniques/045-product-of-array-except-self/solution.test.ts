import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { productExceptSelf } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3,4]], expected: [24,12,8,6] },
  { input: [[-1,1,0,-3,3]], expected: [0,0,9,0,0] },
  { input: [[2,3]], expected: [3,2] },
  { input: [[0,0]], expected: [0,0] },
];

describe("045. Product of Array Except Self", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("productExceptSelf", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof productExceptSelf>;
      const result = clean(productExceptSelf(...args));
      expect(result).toEqual(expected);
    });
  });
});
