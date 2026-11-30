import { describe, it, expect } from "vitest";
import { fromArrayWithCycle } from "../../../lib/list-node";
import { hasCycle } from "./solution";

const cases = [
  { values: [3, 2, 0, -4], pos: 1, expected: true },
  { values: [1, 2], pos: 0, expected: true },
  { values: [1], pos: -1, expected: false },
  { values: [], pos: -1, expected: false },
  { values: [1, 2, 3, 4], pos: -1, expected: false },
  { values: [1], pos: 0, expected: true },
];

describe("075. Linked List Cycle", () => {
  cases.forEach(({ values, pos, expected }, i) => {
    it(`case ${i + 1}: ${JSON.stringify(values)}, pos = ${pos}`, () => {
      expect(hasCycle(fromArrayWithCycle(values, pos))).toBe(expected);
    });
  });
});
