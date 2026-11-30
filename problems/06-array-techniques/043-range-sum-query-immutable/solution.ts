/**
 * 043 · Range Sum Query - Immutable · Easy
 * Topic: Array Techniques (Prefix Sum, Kadane, Intervals)
 * LeetCode: https://leetcode.com/problems/range-sum-query-immutable/
 *
 * Build a class that answers many sumRange(left, right) queries fast
 * (sum of nums[left..right], inclusive).
 *
 * Example:
 *   const a = new NumArray([-2,0,3,-5,2,-1]);
 *   a.sumRange(0, 2) -> 1
 *   a.sumRange(2, 5) -> -1
 *   a.sumRange(0, 5) -> -3
 *
 * Hint (try without it first): Precompute prefix sums in the constructor: sum(l..r) = prefix[r+1] - prefix[l].
 *
 * ▶ Check:  npm run solve 43    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 43    (re-runs tests every time you save)
 */
export class NumArray {
  constructor(nums: number[]) {
    // Write your solution here
  }

  sumRange(left: number, right: number): number {
    throw new Error("Not implemented");
  }
}
