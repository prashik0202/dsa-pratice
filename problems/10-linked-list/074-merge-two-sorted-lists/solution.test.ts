import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { fromArray, toArray } from "../../../lib/list-node";
import { mergeTwoLists } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,4],[1,3,4]], expected: [1,1,2,3,4,4] },
  { input: [[],[]], expected: [] },
  { input: [[],[0]], expected: [0] },
  { input: [[5],[1,2,4]], expected: [1,2,4,5] },
];

describe("074. Merge Two Sorted Lists", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("mergeTwoLists", input)}`, () => {
      const listArgs = [0,1];
      const args = input.map((v, j) =>
        listArgs.includes(j) ? fromArray(v as number[]) : structuredClone(v),
      ) as Parameters<typeof mergeTwoLists>;
      const result = toArray(mergeTwoLists(...args));
      expect(result).toEqual(expected);
    });
  });
});
