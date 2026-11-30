import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { fromArray, toArray } from "../../../lib/list-node";
import { addTwoNumbers } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[2,4,3],[5,6,4]], expected: [7,0,8] },
  { input: [[0],[0]], expected: [0] },
  { input: [[9,9,9,9,9,9,9],[9,9,9,9]], expected: [8,9,9,9,0,0,0,1] },
  { input: [[5],[5]], expected: [0,1] },
];

describe("080. Add Two Numbers", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("addTwoNumbers", input)}`, () => {
      const listArgs = [0,1];
      const args = input.map((v, j) =>
        listArgs.includes(j) ? fromArray(v as number[]) : structuredClone(v),
      ) as Parameters<typeof addTwoNumbers>;
      const result = toArray(addTwoNumbers(...args));
      expect(result).toEqual(expected);
    });
  });
});
