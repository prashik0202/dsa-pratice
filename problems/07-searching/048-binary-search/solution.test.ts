import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { search } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[-1,0,3,5,9,12],9], expected: 4 },
  { input: [[-1,0,3,5,9,12],2], expected: -1 },
  { input: [[5],5], expected: 0 },
  { input: [[5],-5], expected: -1 },
  { input: [[1,3,5,7,9,11],1], expected: 0 },
  { input: [[1,3,5,7,9,11],11], expected: 5 },
];

describe("048. Binary Search", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("search", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof search>;
      const result = clean(search(...args));
      expect(result).toEqual(expected);
    });
  });
});
