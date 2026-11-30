import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { minEatingSpeed } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[3,6,7,11],8], expected: 4 },
  { input: [[30,11,23,4,20],5], expected: 30 },
  { input: [[30,11,23,4,20],6], expected: 23 },
  { input: [[312884470],312884469], expected: 2 },
  { input: [[1,1,1,1],4], expected: 1 },
];

describe("055. Koko Eating Bananas", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("minEatingSpeed", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof minEatingSpeed>;
      const result = clean(minEatingSpeed(...args));
      expect(result).toEqual(expected);
    });
  });
});
