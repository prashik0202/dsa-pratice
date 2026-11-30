/**
 * 016 · Two Sum · Easy
 * Topic: Hashing (HashMap / HashSet)
 * LeetCode: https://leetcode.com/problems/two-sum/
 *
 * Return the indices of the two numbers that add up to target. Exactly one
 * answer exists; you can't use the same element twice. Any order is accepted.
 *
 * Example: nums = [2,7,11,15], target = 9 -> [0,1]
 *
 * Hint (try without it first): Map each value to its index. For each num, check if target - num is already in the map.
 *
 * ▶ Check:  npm run solve 16    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 16    (re-runs tests every time you save)
 */
export function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();

  for(let i=0; i<nums.length; i++) {
    const complement = target - nums[i];

    if(map.has(complement)) {
      return [map.get(complement)!, i];
    }

    map.set(nums[i], i);
  }

  return []

}
