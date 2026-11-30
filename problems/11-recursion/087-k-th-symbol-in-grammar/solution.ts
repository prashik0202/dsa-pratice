/**
 * 087 · K-th Symbol in Grammar · Medium
 * Topic: Recursion
 * LeetCode: https://leetcode.com/problems/k-th-symbol-in-grammar/
 *
 * Row 1 is "0". Each next row replaces 0 -> "01" and 1 -> "10" in the previous
 * row. Return the kth (1-indexed) symbol in row n.
 *
 *   row 1: 0
 *   row 2: 01
 *   row 3: 0110
 *   row 4: 01101001
 *
 * Example: n = 2, k = 2 -> 1
 * One test uses n = 30, so don't build the rows!
 *
 * Hint (try without it first): Symbol k in row n comes from symbol ceil(k/2) in row n-1. Odd k keeps it, even k flips it.
 *
 * ▶ Check:  npm run solve 87    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 87    (re-runs tests every time you save)
 */
export function kthGrammar(n: number, k: number): number {
  // Write your solution here
  throw new Error("Not implemented");
}
