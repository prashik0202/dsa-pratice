/**
 * 018 · Valid Anagram · Easy
 * Topic: Hashing (HashMap / HashSet)
 * LeetCode: https://leetcode.com/problems/valid-anagram/
 *
 * Return true if t is an anagram of s (same letters, same counts).
 *
 * Example: s = "anagram", t = "nagaram" -> true
 * Example: s = "rat",     t = "car"     -> false
 *
 * Hint (try without it first): Count characters of s in a map, decrement with t.
 *
 * ▶ Check:  npm run solve 18    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 18    (re-runs tests every time you save)
 */
export function isAnagram(s: string, t: string): boolean {
  
  if(s.length !== t.length) return false;
  
  const map = new Map<string,number>();
  
  for(const char of s) {
    map.set(char,(map.get(char) ?? 0) + 1);
  }

  for(const char of t) {
    if(!map.has(char)) {
      return false;
    }

    const count = map.get(char)! -1;

    if(count === 0) {
      map.delete(char);
    } else {
      map.set(char, count);
    }

  }

  return map.size === 0;

}
