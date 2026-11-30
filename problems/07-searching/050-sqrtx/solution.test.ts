import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { mySqrt } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [4], expected: 2 },
  { input: [8], expected: 2 },
  { input: [0], expected: 0 },
  { input: [1], expected: 1 },
  { input: [2147395599], expected: 46339 },
  { input: [16], expected: 4 },
  { input: [15], expected: 3 },
];

describe("050. Sqrt(x)", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("mySqrt", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof mySqrt>;
      const result = clean(mySqrt(...args));
      expect(result).toEqual(expected);
    });
  });
});
