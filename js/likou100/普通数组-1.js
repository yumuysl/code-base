//普通数组：最大子数组和

/*
 * 方法一：动态规划
 */
function getMax(nums) {
  let pre = 0,
    maxAns = nums[0];
  for (const x of nums) {
    pre = Math.max(pre + x, x);
    maxAns = Math.max(maxAns, pre);
  }
  return maxAns;
}

const test1 = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
console.log("test1", getMax(test1));

const test2 = [1];
console.log("test2", getMax(test2));

const test3 = [5, 4, -1, 7, 8];
console.log("test3", getMax(test3));
