import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { fromArray, toArray } from "../../../lib/list-node";
import { reorderList } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3,4]], expected: [1,4,2,3] },
  { input: [[1,2,3,4,5]], expected: [1,5,2,4,3] },
  { input: [[1]], expected: [1] },
  { input: [[1,2]], expected: [1,2] },
];

describe("081. Reorder List", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("reorderList", input)}`, () => {
      const listArgs = [0];
      const args = input.map((v, j) =>
        listArgs.includes(j) ? fromArray(v as number[]) : structuredClone(v),
      ) as Parameters<typeof reorderList>;
      reorderList(...args);
      expect(toArray(args[0])).toEqual(expected);
    });
  });
});
