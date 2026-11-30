/**
 * 024 · Valid Palindrome · Easy
 * Topic: Two Pointers
 * LeetCode: https://leetcode.com/problems/valid-palindrome/
 *
 * Ignoring case and all non-alphanumeric characters, does s read the same
 * forwards and backwards?
 *
 * Example: "A man, a plan, a canal: Panama" -> true
 * Example: "race a car"                     -> false
 *
 * Hint (try without it first): Left and right pointers; skip characters that aren't letters/digits.
 *
 * ▶ Check:  npm run solve 24    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 24    (re-runs tests every time you save)
 */
export function isPalindrome(s: string): boolean {
  
  const filtered = s
  .replace(/[^a-zA-Z0-9]/g, "")
  .toLowerCase();

  for(let i=0; i<filtered.length; i++) {
    if(filtered[i] !== filtered[filtered.length - (i+1)]) {
      return false;
    }
  }

  return true;
}
