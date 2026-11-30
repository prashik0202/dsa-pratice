import { describe, it, expect } from "vitest";
import { runDesign } from "../../../lib/test-helpers";
import { MyQueue } from "./solution";

const cases: { ops: string[]; args: unknown[][]; expected: unknown[] }[] = [
  { ops: ["MyQueue","push","push","peek","pop","empty"], args: [[],[1],[2],[],[],[]], expected: [null,null,null,1,1,false] },
  { ops: ["MyQueue","push","push","push","pop","push","pop","pop","pop","empty"], args: [[],[1],[2],[3],[],[4],[],[],[],[]], expected: [null,null,null,null,1,null,2,3,4,true] },
];

describe("066. Implement Queue using Stacks", () => {
  cases.forEach(({ ops, args, expected }, i) => {
    it(`case ${i + 1}: ${ops.slice(1).join(", ")}`, () => {
      expect(runDesign(MyQueue, ops, args)).toEqual(expected);
    });
  });
});
