import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { fib } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [0], expected: 0 },
  { input: [1], expected: 1 },
  { input: [2], expected: 1 },
  { input: [3], expected: 2 },
  { input: [4], expected: 3 },
  { input: [10], expected: 55 },
  { input: [30], expected: 832040 },
];

describe("082. Fibonacci Number", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("fib", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof fib>;
      const result = clean(fib(...args));
      expect(result).toEqual(expected);
    });
  });
});
