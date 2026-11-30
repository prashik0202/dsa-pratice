import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { maxArea } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,8,6,2,5,4,8,3,7]], expected: 49 },
  { input: [[1,1]], expected: 1 },
  { input: [[4,3,2,1,4]], expected: 16 },
  { input: [[1,2,1]], expected: 2 },
];

describe("030. Container With Most Water", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("maxArea", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof maxArea>;
      const result = clean(maxArea(...args));
      expect(result).toEqual(expected);
    });
  });
});
