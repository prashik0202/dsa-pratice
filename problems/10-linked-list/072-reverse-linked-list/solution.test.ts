import { describe, it, expect } from "vitest";
import { fromArray, toArray } from "../../../lib/list-node";
import { reverseList, reverseListRecursive } from "./solution";

const cases = [
  { input: [1, 2, 3, 4, 5], expected: [5, 4, 3, 2, 1] },
  { input: [1, 2], expected: [2, 1] },
  { input: [], expected: [] },
  { input: [7], expected: [7] },
];

describe("072. Reverse Linked List (Iterative + Recursive)", () => {
  for (const [name, fn] of Object.entries({ reverseList, reverseListRecursive })) {
    describe(name, () => {
      cases.forEach(({ input, expected }, i) => {
        it(`case ${i + 1}: ${JSON.stringify(input)}`, () => {
          expect(toArray(fn(fromArray(input)))).toEqual(expected);
        });
      });
    });
  }
});
