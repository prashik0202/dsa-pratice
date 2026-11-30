import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { fromArray, toArray } from "../../../lib/list-node";
import { isPalindrome } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,2,1]], expected: true },
  { input: [[1,2]], expected: false },
  { input: [[1]], expected: true },
  { input: [[1,2,3,2,1]], expected: true },
  { input: [[1,2,3]], expected: false },
];

describe("077. Palindrome Linked List", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("isPalindrome", input)}`, () => {
      const listArgs = [0];
      const args = input.map((v, j) =>
        listArgs.includes(j) ? fromArray(v as number[]) : structuredClone(v),
      ) as Parameters<typeof isPalindrome>;
      const result = clean(isPalindrome(...args));
      expect(result).toEqual(expected);
    });
  });
});
