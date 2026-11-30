import { describe, it, expect } from "vitest";
import { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort } from "./solution";

const fixed: number[][] = [
  [5, 2, 3, 1],
  [5, 1, 1, 2, 0, 0],
  [],
  [1],
  [2, 1],
  [1, 2, 3, 4, 5],
  [5, 4, 3, 2, 1],
  [-3, 10, 0, -3, 7, 2, -100],
];

// deterministic "random" data so failures are reproducible
let seed = 42;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const big = Array.from({ length: 300 }, () => Math.floor(rand() * 2000) - 1000);

const algorithms = { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort };

describe("056. Sorting Algorithms (Bubble, Selection, Insertion, Merge, Quick)", () => {
  for (const [name, sort] of Object.entries(algorithms)) {
    describe(name, () => {
      [...fixed, big].forEach((input, i) => {
        const shown = input.length > 10 ? `${input.length} random numbers` : JSON.stringify(input);
        it(`case ${i + 1}: ${shown}`, () => {
          const expected = [...input].sort((a, b) => a - b);
          expect(sort([...input])).toEqual(expected);
        });
      });
    });
  }
});
