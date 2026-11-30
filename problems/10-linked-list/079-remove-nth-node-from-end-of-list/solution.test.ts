import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { fromArray, toArray } from "../../../lib/list-node";
import { removeNthFromEnd } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3,4,5],2], expected: [1,2,3,5] },
  { input: [[1],1], expected: [] },
  { input: [[1,2],1], expected: [1] },
  { input: [[1,2],2], expected: [2] },
];

describe("079. Remove Nth Node From End of List", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("removeNthFromEnd", input)}`, () => {
      const listArgs = [0];
      const args = input.map((v, j) =>
        listArgs.includes(j) ? fromArray(v as number[]) : structuredClone(v),
      ) as Parameters<typeof removeNthFromEnd>;
      const result = toArray(removeNthFromEnd(...args));
      expect(result).toEqual(expected);
    });
  });
});
