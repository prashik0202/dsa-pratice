import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { removeDuplicates } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["abbaca"], expected: "ca" },
  { input: ["azxxzy"], expected: "ay" },
  { input: ["a"], expected: "a" },
  { input: ["aa"], expected: "" },
];

describe("064. Remove All Adjacent Duplicates In String", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("removeDuplicates", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof removeDuplicates>;
      const result = clean(removeDuplicates(...args));
      expect(result).toEqual(expected);
    });
  });
});
