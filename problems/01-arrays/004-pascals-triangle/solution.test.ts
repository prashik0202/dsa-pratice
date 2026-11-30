import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { generate } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [5], expected: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]] },
  { input: [1], expected: [[1]] },
  { input: [2], expected: [[1],[1,1]] },
];

describe("004. Pascal's Triangle", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("generate", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof generate>;
      const result = clean(generate(...args));
      expect(result).toEqual(expected);
    });
  });
});
