//链表：环形链表2
import { getLink } from "./链表-0.js";

/*
 * 方案一：快慢指针
 * 时间复杂度：O(n)
 * 空间复杂度：O(1)
 */
function hasCyclePos(head) {
  if (head === null) {
    return null;
  }
  let slow = head,
    fast = head;
  while (fast !== null) {
    slow = slow.next;
    if (fast.next !== null) {
      fast = fast.next.next;
    } else {
      return null;
    }

    if (fast === slow) {
      let ptr = head;
      while (ptr !== slow) {
        ptr = ptr.next;
        slow = slow.next;
      }
      return ptr;
    }
  }
  return null;
}

const linkA = getLink([3, 2, 0, 4], true);

console.log("原始链表：");
console.dir(linkA, {
  depth: 8,
});

console.log("测试结果：", hasCyclePos(linkA.data));
