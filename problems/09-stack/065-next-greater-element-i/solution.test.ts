import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { nextGreaterElement } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[4,1,2],[1,3,4,2]], expected: [-1,3,-1] },
  { input: [[2,4],[1,2,3,4]], expected: [3,-1] },
  { input: [[1],[1]], expected: [-1] },
  { input: [[1,3,5,2,4],[6,5,4,3,2,1,7]], expected: [7,7,7,7,7] },
];

describe("065. Next Greater Element I", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("nextGreaterElement", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof nextGreaterElement>;
      const result = clean(nextGreaterElement(...args));
      expect(result).toEqual(expected);
    });
  });
});
