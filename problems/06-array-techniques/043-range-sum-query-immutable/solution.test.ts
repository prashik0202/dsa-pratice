import { describe, it, expect } from "vitest";
import { runDesign } from "../../../lib/test-helpers";
import { NumArray } from "./solution";

const cases: { ops: string[]; args: unknown[][]; expected: unknown[] }[] = [
  { ops: ["NumArray","sumRange","sumRange","sumRange"], args: [[[-2,0,3,-5,2,-1]],[0,2],[2,5],[0,5]], expected: [null,1,-1,-3] },
  { ops: ["NumArray","sumRange","sumRange"], args: [[[5]],[0,0],[0,0]], expected: [null,5,5] },
  { ops: ["NumArray","sumRange","sumRange","sumRange"], args: [[[1,2,3,4]],[1,2],[0,3],[3,3]], expected: [null,5,10,4] },
];

describe("043. Range Sum Query - Immutable", () => {
  cases.forEach(({ ops, args, expected }, i) => {
    it(`case ${i + 1}: ${ops.slice(1).join(", ")}`, () => {
      expect(runDesign(NumArray, ops, args)).toEqual(expected);
    });
  });
});
