import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { exist } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]],"ABCCED"], expected: true },
  { input: [[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]],"SEE"], expected: true },
  { input: [[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]],"ABCB"], expected: false },
  { input: [[["a"]],"a"], expected: true },
  { input: [[["a","b"],["c","d"]],"abdc"], expected: true },
  { input: [[["a","b"],["c","d"]],"abcd"], expected: false },
];

describe("096. Word Search", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("exist", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof exist>;
      const result = clean(exist(...args));
      expect(result).toEqual(expected);
    });
  });
});
