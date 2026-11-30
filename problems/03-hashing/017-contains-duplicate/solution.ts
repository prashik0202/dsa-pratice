/**
 * 017 · Contains Duplicate · Easy
 * Topic: Hashing (HashMap / HashSet)
 * LeetCode: https://leetcode.com/problems/contains-duplicate/
 *
 * Return true if any value appears at least twice, false if all are distinct.
 *
 * Example: [1,2,3,1] -> true
 * Example: [1,2,3,4] -> false
 *
 * ▶ Check:  npm run solve 17    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 17    (re-runs tests every time you save)
 */
export function containsDuplicate(nums: number[]): boolean {
  const map = new Map<number, number>();

  for(let i = 0; i<nums.length; i++) {
    if(map.has(nums[i])) {
      return true;
    }

    map.set(nums[i], 1);
  }

  return false;
}
