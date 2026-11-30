import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { isPowerOfTwo } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [1], expected: true },
  { input: [16], expected: true },
  { input: [3], expected: false },
  { input: [0], expected: false },
  { input: [-16], expected: false },
  { input: [1024], expected: true },
  { input: [6], expected: false },
];

describe("083. Power of Two", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("isPowerOfTwo", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof isPowerOfTwo>;
      const result = clean(isPowerOfTwo(...args));
      expect(result).toEqual(expected);
    });
  });
});
