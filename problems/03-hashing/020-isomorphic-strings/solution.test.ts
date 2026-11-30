import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { isIsomorphic } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["egg","add"], expected: true },
  { input: ["foo","bar"], expected: false },
  { input: ["paper","title"], expected: true },
  { input: ["badc","baba"], expected: false },
  { input: ["ab","aa"], expected: false },
];

describe("020. Isomorphic Strings", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("isIsomorphic", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof isIsomorphic>;
      const result = clean(isIsomorphic(...args));
      expect(result).toEqual(expected);
    });
  });
});
