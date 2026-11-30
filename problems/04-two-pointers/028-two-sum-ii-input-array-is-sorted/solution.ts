/**
 * 028 · Two Sum II - Input Array Is Sorted · Medium
 * Topic: Two Pointers
 * LeetCode: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
 *
 * numbers is sorted ascending. Return the 1-indexed positions [i, j] (i < j) of
 * the two numbers that add up to target. Use O(1) extra space.
 *
 * Example: numbers = [2,7,11,15], target = 9 -> [1,2]
 *
 * Hint (try without it first): Start pointers at both ends. Sum too small? move left. Too big? move right.
 *
 * ▶ Check:  npm run solve 28    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 28    (re-runs tests every time you save)
 */
export function twoSum(numbers: number[], target: number): number[] {
  let low = 0;
  let high = numbers.length - 1;

  while(low < high) {
    if(numbers[low] + numbers[high] === target) return [low,high];
    if(numbers[low] + numbers[high] > target) {
      high--;
    } else {
      low++;
    }
  }

  return[];
}
