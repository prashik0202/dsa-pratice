import { ListNode } from "../../../lib/list-node";

/**
 * 072 · Reverse Linked List (Iterative + Recursive) · Easy
 * Topic: Linked List
 * LeetCode: https://leetcode.com/problems/reverse-linked-list/
 *
 * Reverse a singly linked list and return the new head. Write it TWICE:
 *   reverseList           iterative (loop with pointers)
 *   reverseListRecursive  recursive (no loops)
 * (Tests build the list from an array for you: [1,2,3] means 1 -> 2 -> 3.)
 *
 * Example: [1,2,3,4,5] -> [5,4,3,2,1]
 *
 * Hint (try without it first): Iterative: prev, cur, next pointers. Recursive: reverse the rest, then head.next.next = head; head.next = null.
 *
 * ▶ Check:  npm run solve 72    (runs the tests, records the date when all pass)
 * ▶ Watch:  npm run watch 72    (re-runs tests every time you save)
 */
export function reverseList(head: ListNode | null): ListNode | null {
  // Iterative version
  throw new Error("Not implemented");
}

export function reverseListRecursive(head: ListNode | null): ListNode | null {
  // Recursive version
  throw new Error("Not implemented");
}
