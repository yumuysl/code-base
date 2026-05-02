//双指针：接雨水

/*
 * 方法一：动态规划
 * 时间复杂度：O(n)
 * 空间复杂度：O(n)
 */
function getWater1(height) {
  const n = height.length;
  if (n === 0) {
    return 0;
  }

  let lefhtMax = new Array(n).fill(0);
  lefhtMax[0] = height[0];
  for (let i = 1; i <= n - 1; i++) {
    lefhtMax[i] = Math.max(lefhtMax[i - 1], height[i]);
  }

  let rightMax = new Array(n).fill(0);
  rightMax[n - 1] = height[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    rightMax[i] = Math.max(rightMax[i + 1], height[i]);
  }

  let ans = 0;
  for (let i = 0; i < n; i++) {
    ans += Math.min(lefhtMax[i], rightMax[i]) - height[i];
  }
  return ans;
}

/*
 * 方法二：双指针
 * 时间复杂度：O(n)
 * 空间复杂度：O(1)
 */
function getWater(height) {
  let ans = 0;
  let left = 0,
    right = height.length - 1,
    leftMax = 0,
    rightMax = 0;

  while (left < right) {
    leftMax = Math.max(height[left], leftMax);
    rightMax = Math.max(height[right], rightMax);
    if (height[left] < height[right]) {
      ans += leftMax - height[left];
      ++left;
    } else {
      ans += rightMax - height[right];
      --right;
    }
  }
  return ans;
}

const test1 = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1];
console.log("test1: ", getWater(test1));

const test2 = [4, 2, 0, 3, 2, 5];
console.log("test2: ", getWater(test2));
