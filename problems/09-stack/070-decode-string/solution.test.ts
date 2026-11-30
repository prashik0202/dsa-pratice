import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { decodeString } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: ["3[a]2[bc]"], expected: "aaabcbc" },
  { input: ["3[a2[c]]"], expected: "accaccacc" },
  { input: ["2[abc]3[cd]ef"], expected: "abcabccdcdcdef" },
  { input: ["abc"], expected: "abc" },
  { input: ["10[a]"], expected: "aaaaaaaaaa" },
];

describe("070. Decode String", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("decodeString", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof decodeString>;
      const result = clean(decodeString(...args));
      expect(result).toEqual(expected);
    });
  });
});
