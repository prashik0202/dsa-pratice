/**
 * 088 · Tower of Hanoi · Medium
 * Topic: Recursion
 * Classic problem (not on LeetCode)
 *
 * n disks of different sizes sit on peg "A", largest at the bottom. Move them
 * all to peg "C" using peg "B" as a helper. Rules: move one disk at a time and
 * never place a bigger disk on a smaller one.
 * Return the list of moves in order, each as [from, to], e.g. ["A","C"].
 * The optimal solution uses 2^n - 1 moves (the tests require that).
 *
 * Example: n = 2 -> [["A","B"],["A","C"],["B","C"]]
 *
 * Hint (try without it first): Move n-1 disks A->B, move the biggest A->C, move n-1 disks B->C. Write a helper hanoi(n, from, to, via).
 *
 * ▶ Check:  npm run solve 88    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 88    (re-runs tests every time you save)
 */
export function towerOfHanoi(n: number): string[][] {
  // Write your solution here
  throw new Error("Not implemented");
}
