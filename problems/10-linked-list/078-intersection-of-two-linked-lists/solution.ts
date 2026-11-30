import { ListNode } from "../../../lib/list-node";

/**
 * 078 · Intersection of Two Linked Lists · Easy
 * Topic: Linked List
 * LeetCode: https://leetcode.com/problems/intersection-of-two-linked-lists/
 *
 * Two lists may merge into a shared tail. Return the first SHARED NODE
 * (same object, not just same value), or null.
 *
 * Example: A = 4 -> 1 ↘
 *                      8 -> 4 -> 5   -> returns the node 8
 *          B = 5 -> 6 -> 1 ↗
 *
 * Hint (try without it first): Walk pointer a over A then B, pointer b over B then A. They meet at the intersection (or both reach null).
 *
 * ▶ Check:  npm run solve 78    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 78    (re-runs tests every time you save)
 */
export function getIntersectionNode(headA: ListNode | null, headB: ListNode | null): ListNode | null {
  // Write your solution here
  throw new Error("Not implemented");
}
