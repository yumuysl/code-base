//哈希：最长连续序列
function longestArr(nums) {
  const collection = new Set(nums);
  let max = 0;
  for (const x of collection) {
    if (collection.has(x - 1)) {
      continue;
    }

    let y = x + 1;
    while (collection.has(y)) {
      y++;
    }

    max = Math.max(max, y - x);
  }

  return max;
}

const test1 = [100, 4, 200, 1, 3, 2];
console.log("test1", longestArr(test1));

const test2 = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1];
console.log("test2", longestArr(test2));

const test3 = [1, 0, 1, 2];
console.log("test3", longestArr(test3));
