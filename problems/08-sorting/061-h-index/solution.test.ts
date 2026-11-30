import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { hIndex } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[3,0,6,1,5]], expected: 3 },
  { input: [[1,3,1]], expected: 1 },
  { input: [[0]], expected: 0 },
  { input: [[100]], expected: 1 },
  { input: [[0,0,0]], expected: 0 },
  { input: [[4,4,4,4]], expected: 4 },
];

describe("061. H-Index", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("hIndex", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof hIndex>;
      const result = clean(hIndex(...args));
      expect(result).toEqual(expected);
    });
  });
});
