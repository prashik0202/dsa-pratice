import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { fromArray, toArray } from "../../../lib/list-node";
import { middleNode } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3,4,5]], expected: [3,4,5] },
  { input: [[1,2,3,4,5,6]], expected: [4,5,6] },
  { input: [[1]], expected: [1] },
  { input: [[1,2]], expected: [2] },
];

describe("073. Middle of the Linked List", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("middleNode", input)}`, () => {
      const listArgs = [0];
      const args = input.map((v, j) =>
        listArgs.includes(j) ? fromArray(v as number[]) : structuredClone(v),
      ) as Parameters<typeof middleNode>;
      const result = toArray(middleNode(...args));
      expect(result).toEqual(expected);
    });
  });
});
