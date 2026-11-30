/**
 * 021 · Group Anagrams · Medium
 * Topic: Hashing (HashMap / HashSet)
 * LeetCode: https://leetcode.com/problems/group-anagrams/
 *
 * Group the strings that are anagrams of each other. Groups and the words
 * inside them can be in any order.
 *
 * Example: ["eat","tea","tan","ate","nat","bat"]
 *       -> [["bat"],["nat","tan"],["ate","eat","tea"]]
 *
 * Hint (try without it first): Use the sorted word (or a 26-letter count) as the HashMap key.
 *
 * ▶ Check:  npm run solve 21    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 21    (re-runs tests every time you save)
 */
export function groupAnagrams(strs: string[]): string[][] {

  const sortedStrs = strs.map((s) => sortString(s));
  
  const anagramsMap = new Map<string, string[]>();

  for (let i = 0; i < strs.length; i++) {
    if(!anagramsMap.has(sortedStrs[i])) {
      anagramsMap.set(sortedStrs[i], []);
    }
    anagramsMap.get(sortedStrs[i])!.push(strs[i]);
  }
  return Array.from(anagramsMap.values());
}

function sortString(s: string): string {
  return s.split("").sort().join("");
}
