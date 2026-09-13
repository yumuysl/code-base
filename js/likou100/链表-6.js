//链表：合并两个有序链表
import { getLink } from "./链表-0.js";

/*
 * 方案一：
 * 时间复杂度：
 * 空间复杂度：
 */
function mergeLink(headA, headB) {}

const linkA = getLink([1, 2, 4]);
const linkB = getLink([1, 3, 4]);

console.log("原始链表：");
console.dir(linkA, {
  depth: 8,
});
console.dir(linkB, {
  depth: 8,
});

console.log("测试结果：", mergeLink(linkA.data, linkB.data));
