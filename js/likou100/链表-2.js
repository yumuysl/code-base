//链表：反转链表
import { getLink } from "./链表-0.js";

/*
 * 方案一：迭代（插头法）
 * 时间复杂度：O(n)
 * 空间复杂度：O(1)
 */
function reservedLink1(head) {
  let pre = null;
  let cur = head;
  while (cur !== null) {
    const next = cur.next;
    cur.next = pre;
    pre = cur;
    cur = next;
  }
  return pre;
}

/*
 * 方案二：递归（插尾法）
 * 时间复杂度：O(n)
 * 空间复杂度：O(n)
 */
function reservedLink(head) {
  if (head === null || head.next === null) {
    return head;
  }

  const prevHead = reservedLink(head.next);
  const tail = head.next;
  tail.next = head;
  head.next = null;
  return prevHead;
}

const linkA = getLink([1, 9, 1, 2, 4]);

console.log("原始链表：");
console.dir(linkA, {
  depth: null,
});

console.log("测试结果：");
console.dir(reservedLink(linkA.data), {
  depth: null,
});
