import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { largestNumber } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[10,2]], expected: "210" },
  { input: [[3,30,34,5,9]], expected: "9534330" },
  { input: [[0,0]], expected: "0" },
  { input: [[1]], expected: "1" },
  { input: [[432,43243]], expected: "43243432" },
  { input: [[8308,8308,830]], expected: "83088308830" },
];

describe("060. Largest Number", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("largestNumber", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof largestNumber>;
      const result = clean(largestNumber(...args));
      expect(result).toEqual(expected);
    });
  });
});
