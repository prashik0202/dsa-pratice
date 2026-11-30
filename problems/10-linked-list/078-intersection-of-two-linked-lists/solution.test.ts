import { describe, it, expect } from "vitest";
import { fromArray, toArray, ListNode } from "../../../lib/list-node";
import { getIntersectionNode } from "./solution";

// listA = a + common, listB = b + common (the common tail is the SAME nodes)
const cases = [
  { a: [4, 1], b: [5, 6, 1], common: [8, 4, 5] },
  { a: [1, 9, 1], b: [3], common: [2, 4] },
  { a: [2, 6, 4], b: [1, 5], common: [] },
  { a: [], b: [], common: [1, 2] },
  { a: [1], b: [], common: [3] },
];

function join(prefix: number[], tail: ListNode | null): ListNode | null {
  const head = fromArray(prefix);
  if (!head) return tail;
  let n = head;
  while (n.next) n = n.next;
  n.next = tail;
  return head;
}

describe("078. Intersection of Two Linked Lists", () => {
  cases.forEach(({ a, b, common }, i) => {
    it(`case ${i + 1}: A=${JSON.stringify([...a, ...common])} B=${JSON.stringify([...b, ...common])}`, () => {
      const shared = fromArray(common);
      const result = getIntersectionNode(join(a, shared), join(b, shared));
      expect(result === shared, `expected the node starting ${JSON.stringify(common)}, got ${JSON.stringify(toArray(result))}`).toBe(true);
    });
  });
});
