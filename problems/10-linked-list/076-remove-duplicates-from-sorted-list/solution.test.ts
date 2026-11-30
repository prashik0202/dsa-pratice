import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { fromArray, toArray } from "../../../lib/list-node";
import { deleteDuplicates } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,1,2]], expected: [1,2] },
  { input: [[1,1,2,3,3]], expected: [1,2,3] },
  { input: [[]], expected: [] },
  { input: [[1,1,1]], expected: [1] },
];

describe("076. Remove Duplicates from Sorted List", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("deleteDuplicates", input)}`, () => {
      const listArgs = [0];
      const args = input.map((v, j) =>
        listArgs.includes(j) ? fromArray(v as number[]) : structuredClone(v),
      ) as Parameters<typeof deleteDuplicates>;
      const result = toArray(deleteDuplicates(...args));
      expect(result).toEqual(expected);
    });
  });
});
