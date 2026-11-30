import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { rotate } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3,4,5,6,7],3], expected: [5,6,7,1,2,3,4] },
  { input: [[-1,-100,3,99],2], expected: [3,99,-1,-100] },
  { input: [[1,2],3], expected: [2,1] },
  { input: [[1],0], expected: [1] },
  { input: [[1,2,3],0], expected: [1,2,3] },
];

describe("005. Rotate Array", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("rotate", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof rotate>;
      rotate(...args);
      expect(clean(args[0])).toEqual(expected);
    });
  });
});
