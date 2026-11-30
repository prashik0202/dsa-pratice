import { describe, it, expect } from "vitest";
import { runDesign } from "../../../lib/test-helpers";
import { MinStack } from "./solution";

const cases: { ops: string[]; args: unknown[][]; expected: unknown[] }[] = [
  { ops: ["MinStack","push","push","push","getMin","pop","top","getMin"], args: [[],[-2],[0],[-3],[],[],[],[]], expected: [null,null,null,null,-3,null,0,-2] },
  { ops: ["MinStack","push","push","push","getMin","pop","getMin","pop","getMin"], args: [[],[2],[0],[0],[],[],[],[],[]], expected: [null,null,null,null,0,null,0,null,2] },
];

describe("067. Min Stack", () => {
  cases.forEach(({ ops, args, expected }, i) => {
    it(`case ${i + 1}: ${ops.slice(1).join(", ")}`, () => {
      expect(runDesign(MinStack, ops, args)).toEqual(expected);
    });
  });
});
