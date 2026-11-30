import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { dailyTemperatures } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[73,74,75,71,69,72,76,73]], expected: [1,1,4,2,1,1,0,0] },
  { input: [[30,40,50,60]], expected: [1,1,1,0] },
  { input: [[30,60,90]], expected: [1,1,0] },
  { input: [[90,80,70]], expected: [0,0,0] },
];

describe("069. Daily Temperatures", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("dailyTemperatures", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof dailyTemperatures>;
      const result = clean(dailyTemperatures(...args));
      expect(result).toEqual(expected);
    });
  });
});
