import { describe, it, expect } from "vitest";
import { clean, label, sortOuter } from "../../../lib/test-helpers";
import { permute } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3]], expected: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]] },
  { input: [[0,1]], expected: [[0,1],[1,0]] },
  { input: [[1]], expected: [[1]] },
];

describe("090. Permutations", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("permute", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof permute>;
      const result = clean(permute(...args));
      expect(sortOuter(result)).toEqual(sortOuter(expected as typeof result));
    });
  });
});
