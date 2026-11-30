import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { kthGrammar } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [1,1], expected: 0 },
  { input: [2,1], expected: 0 },
  { input: [2,2], expected: 1 },
  { input: [3,3], expected: 1 },
  { input: [4,5], expected: 1 },
  { input: [30,434991989], expected: 0 },
];

describe("087. K-th Symbol in Grammar", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("kthGrammar", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof kthGrammar>;
      const result = clean(kthGrammar(...args));
      expect(result).toEqual(expected);
    });
  });
});
