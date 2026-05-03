//回文链表
import { getLink } from "./链表-0.js";

/*
 * 方案一：递归
 * 时间复杂度：O(n)
 * 空间复杂度：O(n)
 */
let frontPointer;
function isPalindrome(head) {
  frontPointer = head;
  return recuslveyCheck(head);
}

const recuslveyCheck = (currentNode) => {
  if (currentNode !== null) {
    if (!recuslveyCheck(currentNode.next)) {
      return false;
    }

    if (currentNode.value !== frontPointer.value) {
      return false;
    }

    frontPointer = frontPointer.next;
  }

  return true;
};

/*
 * 方案二：快慢指针
 * 思路：使用快慢指针获取并反转后半部分，之后对比前半部分和后半部分是否一致，恢复后半部分，返回最终结果
 * 时间复杂度：O(n)
 * 空间复杂度：O(1)
 */
const reverseLink = (head) => {
  let prev = null;
  let curr = head;
  while (curr !== null) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
};

const halfLink = (head) => {
  let fast = head;
  let slow = head;
  while (fast.next !== null && fast.next.next !== null) {
    fast = fast.next.next;
    slow = slow.next;
  }

  return slow;
};

function isPalindrome2(head) {
  const endHalfLink = halfLink(head);
  console.dir(endHalfLink, {
    depth: null,
  });
  const reverseEndHalf = reverseLink(endHalfLink.next);
  console.dir(reverseEndHalf, {
    depth: null,
  });
  let p1 = head;
  let p2 = reverseEndHalf;
  let result = true;
  while (result && p2 !== null) {
    if (p1.value !== p2.value) {
      result = false;
    }
    p1 = p1.next;
    p2 = p2.next;
  }

  reverseLink(reverseEndHalf);
  return result;
}

const linkA = getLink([1, 2, 2, 1]);

console.log("原始链表：");
console.dir(linkA, {
  depth: null,
});

console.log("测试结果：", isPalindrome2(linkA.data));
