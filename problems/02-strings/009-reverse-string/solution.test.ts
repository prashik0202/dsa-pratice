import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { reverseString } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [["h","e","l","l","o"]], expected: ["o","l","l","e","h"] },
  { input: [["H","a","n","n","a","h"]], expected: ["h","a","n","n","a","H"] },
  { input: [["a"]], expected: ["a"] },
  { input: [["a","b"]], expected: ["b","a"] },
];

describe("009. Reverse String", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("reverseString", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof reverseString>;
      reverseString(...args);
      expect(clean(args[0])).toEqual(expected);
    });
  });
});
