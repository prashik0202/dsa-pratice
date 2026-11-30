/** Singly linked list node (same shape LeetCode uses). */
export class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

/** [1,2,3] -> 1 -> 2 -> 3 */
export function fromArray(values: number[]): ListNode | null {
  const dummy = new ListNode();
  let tail = dummy;
  for (const v of values) {
    tail.next = new ListNode(v);
    tail = tail.next;
  }
  return dummy.next;
}

/** 1 -> 2 -> 3 -> [1,2,3]. Throws if the list looks cyclic. */
export function toArray(head: ListNode | null, limit = 10_000): number[] {
  const out: number[] = [];
  while (head) {
    out.push(head.val);
    if (out.length > limit) throw new Error("List is too long — did you create a cycle?");
    head = head.next;
  }
  return out;
}

/** Builds a list whose tail points back to the node at index `pos` (-1 = no cycle). */
export function fromArrayWithCycle(values: number[], pos: number): ListNode | null {
  const head = fromArray(values);
  if (pos < 0 || !head) return head;
  let entry: ListNode | null = null;
  let node: ListNode = head;
  for (let i = 0; ; i++) {
    if (i === pos) entry = node;
    if (!node.next) break;
    node = node.next;
  }
  node.next = entry;
  return head;
}

/** Returns the node at index i (0-based). */
export function nodeAt(head: ListNode | null, i: number): ListNode | null {
  while (head && i-- > 0) head = head.next;
  return head;
}
