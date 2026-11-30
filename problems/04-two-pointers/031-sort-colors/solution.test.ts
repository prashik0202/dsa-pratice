import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { sortColors } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[2,0,2,1,1,0]], expected: [0,0,1,1,2,2] },
  { input: [[2,0,1]], expected: [0,1,2] },
  { input: [[0]], expected: [0] },
  { input: [[1,1,1]], expected: [1,1,1] },
  { input: [[2,2,0,0]], expected: [0,0,2,2] },
];

describe("031. Sort Colors", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("sortColors", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof sortColors>;
      sortColors(...args);
      expect(clean(args[0])).toEqual(expected);
    });
  });
});
