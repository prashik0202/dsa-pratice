import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { backspaceCompare } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["ab#c","ad#c"], expected: true },
  { input: ["ab##","c#d#"], expected: true },
  { input: ["a#c","b"], expected: false },
  { input: ["a##c","#a#c"], expected: true },
  { input: ["xy#z","xzz#"], expected: true },
];

describe("063. Backspace String Compare", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("backspaceCompare", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof backspaceCompare>;
      const result = clean(backspaceCompare(...args));
      expect(result).toEqual(expected);
    });
  });
});
