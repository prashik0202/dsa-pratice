import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { majorityElement } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[3,2,3]], expected: 3 },
  { input: [[2,2,1,1,1,2,2]], expected: 2 },
  { input: [[1]], expected: 1 },
  { input: [[6,5,5]], expected: 5 },
  { input: [[-1,-1,2]], expected: -1 },
];

describe("002. Majority Element", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("majorityElement", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof majorityElement>;
      const result = clean(majorityElement(...args));
      expect(result).toEqual(expected);
    });
  });
});
