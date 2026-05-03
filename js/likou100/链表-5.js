//链表：环形链表2
import { getLink } from "./链表-0.js";

/*
 * 方案一：快慢指针
 * 时间复杂度：O(n)
 * 空间复杂度：O(1)
 */
function hasCycle(head) {
  if (head === null || head.next === null) {
    return false;
  }
  let slow = head;
  let fast = head.next;
  while (slow.id !== fast.id) {
    //力扣平台需要去掉id属性，直接slow !== fast
    if (fast === null || fast.next === null) {
      return false;
    }
    slow = slow.next;
    fast = fast.next.next;
  }
  return true;
}

const linkA = getLink([3, 2, 0, 4], true);

console.log("原始链表：");
console.dir(linkA, {
  depth: 8,
});

console.log("测试结果：", hasCycle(linkA.data));
