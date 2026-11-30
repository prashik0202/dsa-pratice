import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { missingNumber } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[3,0,1]], expected: 2 },
  { input: [[0,1]], expected: 2 },
  { input: [[9,6,4,2,3,5,7,0,1]], expected: 8 },
  { input: [[0]], expected: 1 },
  { input: [[1]], expected: 0 },
];

describe("003. Missing Number", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("missingNumber", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof missingNumber>;
      const result = clean(missingNumber(...args));
      expect(result).toEqual(expected);
    });
  });
});
