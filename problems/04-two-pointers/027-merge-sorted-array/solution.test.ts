import { describe, it, expect } from "vitest";
import { clean, label } from "../../../lib/test-helpers";
import { merge } from "./solution";

const cases: { input: unknown[]; expected: unknown }[] = [
  { input: [[1,2,3,0,0,0],3,[2,5,6],3], expected: [1,2,2,3,5,6] },
  { input: [[1],1,[],0], expected: [1] },
  { input: [[0],0,[1],1], expected: [1] },
  { input: [[4,5,6,0,0,0],3,[1,2,3],3], expected: [1,2,3,4,5,6] },
];

describe("027. Merge Sorted Array", () => {
  cases.forEach(({ input, expected }, i) => {
    it(`case ${i + 1}: ${label("merge", input)}`, () => {
      const args = structuredClone(input) as Parameters<typeof merge>;
      merge(...args);
      expect(clean(args[0])).toEqual(expected);
    });
  });
});
