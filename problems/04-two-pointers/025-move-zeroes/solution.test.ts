import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { moveZeroes } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[0,1,0,3,12]], expected: [1,3,12,0,0] },
  { input: [[0]], expected: [0] },
  { input: [[1,2,3]], expected: [1,2,3] },
  { input: [[0,0,1]], expected: [1,0,0] },
  { input: [[4,0,5,0,0,6]], expected: [4,5,6,0,0,0] },
];

describe("025. Move Zeroes", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("moveZeroes", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof moveZeroes>;
      moveZeroes(...args);
      expect(clean(args[0])).toEqual(expected);
    });
  });
});
