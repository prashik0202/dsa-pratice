/**
 * 045 · Product of Array Except Self · Medium
 * Topic: Array Techniques (Prefix Sum, Kadane, Intervals)
 * LeetCode: https://leetcode.com/problems/product-of-array-except-self/
 *
 * Return answer where answer[i] is the product of all elements except nums[i].
 * No division allowed, O(n) time.
 *
 * Example: [1,2,3,4] -> [24,12,8,6]
 *
 * Hint (try without it first): answer[i] = (product of everything to the left) * (product of everything to the right).
 *
 * ▶ Check:  npm run solve 45    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 45    (re-runs tests every time you save)
 */
export function productExceptSelf(nums: number[]): number[] {
  // Write your solution here

  const result = new Array(nums.length).fill(1);

  let prefix = 1;

  // Calculate left products
  for (let i = 0; i < nums.length; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }

  let suffix = 1;

  // Calculate right products
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }

  return result;
}
