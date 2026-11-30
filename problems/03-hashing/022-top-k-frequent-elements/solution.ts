/**
 * 022 · Top K Frequent Elements · Medium
 * Topic: Hashing (HashMap / HashSet)
 * LeetCode: https://leetcode.com/problems/top-k-frequent-elements/
 *
 * Return the k most frequent elements (any order). The answer is unique.
 *
 * Example: nums = [1,1,1,2,2,3], k = 2 -> [1,2]
 *
 * Hint (try without it first): Count with a Map, then sort entries by count (or use bucket sort for O(n)).
 *
 * ▶ Check:  npm run solve 22    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 22    (re-runs tests every time you save)
 */
export function topKFrequent(nums: number[], k: number): number[] {
  // Write your solution here
  const result: number[] = [];
  const countMap = new Map<number, number>();

  for(const num of nums) {
    countMap.set(num, (countMap.get(num) ?? 0) + 1);
  }

  // sorting the map on based value in descending order
  /**
   * map.entries() return map with [key,value] 
   * ... spread operator converts to array
   * eg.
   *    {
          [1, 3],
          [2, 2],
          [3, 1]
        }

      ==> [[1,3], [2,2], [3,1]]
   */
  const sorted = [...countMap.entries()].sort((a,b) => b[1] - a[1]);

  return sorted.slice(0,k).map(([key]) => key);

}