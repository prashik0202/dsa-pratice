import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { myPow } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [2,10], expected: 1024 },
  { input: [2.1,3], expected: 9.261 },
  { input: [2,-2], expected: 0.25 },
  { input: [1,2147483647], expected: 1 },
  { input: [0.5,3], expected: 0.125 },
  { input: [-2,3], expected: -8 },
  { input: [3,0], expected: 1 },
];

describe("085. Pow(x, n)", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("myPow", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof myPow>;
      const result = myPow(...args);
      expect(result).toBeCloseTo(expected as number, 5);
    });
  });
});
