//链表：相交链表
//注意：本地应该使用node节点的id属性检测哈希集合中是否存在节点，但为了和力扣平台一致，未采用id属性，所以本地结果肯定失败
import { getLink } from "./链表-0.js";

/*
 * 方法一：哈希集合
 */
function getIntersectionNode1(headA, headB) {
  const visited = new Set();
  let tmp = headA;
  while (tmp !== null) {
    visited.add(tmp);
    tmp = tmp.next;
  }

  tmp = headB;
  while (tmp !== null) {
    if (visited.has(tmp)) {
      return tmp;
    }
    tmp = tmp.next;
  }

  return null;
}

/*
 * 方法二：双指针
 */
function getIntersectionNode(headA, headB) {
  if (headA === null || headB === null) {
    return null;
  }

  let pA = headA,
    pB = headB;

  while (pA.value !== pB.value) {
    pA = pA.next === null ? headB : pA.next;
    pB = pB.next === null ? headA : pB.next;
  }

  return pA;
}

const linkA = getLink([1, 9, 1, 2, 4]);
const linkB = getLink([3, 2, 4]);

console.log("原始链表：");
console.dir(linkA, {
  depth: null,
});
console.dir(linkB, {
  depth: null,
});

console.log("测试结果：", getIntersectionNode(linkA.data, linkB.data));
