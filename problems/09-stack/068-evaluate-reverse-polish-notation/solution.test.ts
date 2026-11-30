import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { evalRPN } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [["2","1","+","3","*"]], expected: 9 },
  { input: [["4","13","5","/","+"]], expected: 6 },
  { input: [["10","6","9","3","+","-11","*","/","*","17","+","5","+"]], expected: 22 },
  { input: [["3","-4","/"]], expected: 0 },
  { input: [["7"]], expected: 7 },
];

describe("068. Evaluate Reverse Polish Notation", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("evalRPN", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof evalRPN>;
      const result = clean(evalRPN(...args));
      expect(result).toEqual(expected);
    });
  });
});
