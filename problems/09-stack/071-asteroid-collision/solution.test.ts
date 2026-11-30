import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { asteroidCollision } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[5,10,-5]], expected: [5,10] },
  { input: [[8,-8]], expected: [] },
  { input: [[10,2,-5]], expected: [10] },
  { input: [[-2,-1,1,2]], expected: [-2,-1,1,2] },
  { input: [[1,-2,-2,-2]], expected: [-2,-2,-2] },
  { input: [[3,5,-6,2,-1,4]], expected: [-6,2,4] },
];

describe("071. Asteroid Collision", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("asteroidCollision", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof asteroidCollision>;
      const result = clean(asteroidCollision(...args));
      expect(result).toEqual(expected);
    });
  });
});
