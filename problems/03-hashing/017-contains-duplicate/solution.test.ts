import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { containsDuplicate } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3,1]], expected: true },
  { input: [[1,2,3,4]], expected: false },
  { input: [[1,1,1,3,3,4,3,2,4,2]], expected: true },
  { input: [[1]], expected: false },
];

describe("017. Contains Duplicate", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("containsDuplicate", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof containsDuplicate>;
      const result = clean(containsDuplicate(...args));
      expect(result).toEqual(expected);
    });
  });
});
