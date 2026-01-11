let startTime = 0;
let endTime = 0;

const climbingNum = 5;

/*************************** 方案一 **********************************/
/* 回溯 */
function backtrack(choices, state, n, res) {
  // 当爬到第 n 阶时，方案数量加 1
  if (state === n) res.set(0, res.get(0) + 1);
  // 遍历所有选择
  for (const choice of choices) {
    // 剪枝：不允许越过第 n 阶
    if (state + choice > n) continue;
    // 尝试：做出选择，更新状态
    backtrack(choices, state + choice, n, res);
    // 回退
  }
}

/* 爬楼梯：回溯 */
function climbingStairsBacktrack(n) {
  const choices = [1, 2]; // 可选择向上爬 1 阶或 2 阶
  const state = 0; // 从第 0 阶开始爬
  const res = new Map();
  res.set(0, 0); // 使用 res[0] 记录方案数量
  backtrack(choices, state, n, res);
  return res.get(0);
}
startTime = performance.now();
console.log(climbingStairsBacktrack(climbingNum));
endTime = performance.now();
console.log("方案一运行时间：", endTime - startTime);

/***************************** 方案二 ********************************/
/* 搜索 */
function dfs(i) {
  // 已知 dp[1] 和 dp[2] ，返回之
  if (i === 1 || i === 2) return i;
  // dp[i] = dp[i-1] + dp[i-2]
  const count = dfs(i - 1) + dfs(i - 2);
  return count;
}

/* 爬楼梯：搜索 */
function climbingStairsDFS(n) {
  return dfs(n);
}

startTime = performance.now();
console.log(climbingStairsBacktrack(climbingNum));
endTime = performance.now();
console.log("方案二运行时间：", endTime - startTime);

/***************************** 方案三 ********************************/
/* 记忆化搜索 */
function dfs2(i, mem) {
  // 已知 dp[1] 和 dp[2] ，返回之
  if (i === 1 || i === 2) return i;
  // 若存在记录 dp[i] ，则直接返回之
  if (mem[i] != -1) return mem[i];
  // dp[i] = dp[i-1] + dp[i-2]
  const count = dfs2(i - 1, mem) + dfs2(i - 2, mem);
  // 记录 dp[i]
  mem[i] = count;
  return count;
}

/* 爬楼梯：记忆化搜索 */
function climbingStairsDFSMem(n) {
  // mem[i] 记录爬到第 i 阶的方案总数，-1 代表无记录
  const mem = new Array(n + 1).fill(-1);
  return dfs2(n, mem);
}

startTime = performance.now();
console.log(climbingStairsDFSMem(climbingNum));
endTime = performance.now();
console.log("方案三运行时间：", endTime - startTime);

/******************************** 方案四 **************************************/
/* 爬楼梯：动态规划 */
function climbingStairsDP(n) {
  if (n === 1 || n === 2) return n;
  // 初始化 dp 表，用于存储子问题的解
  const dp = new Array(n + 1).fill(-1);
  // 初始状态：预设最小子问题的解
  dp[1] = 1;
  dp[2] = 2;
  // 状态转移：从较小子问题逐步求解较大子问题
  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
}

startTime = performance.now();
console.log(climbingStairsDP(climbingNum));
endTime = performance.now();
console.log("方案四运行时间", endTime - startTime);

/******************************** 方案五 *****************************************/
/* 爬楼梯：空间优化后的动态规划 */
function climbingStairsDPComp(n) {
  if (n === 1 || n === 2) return n;
  let a = 1,
    b = 2;
  for (let i = 3; i <= n; i++) {
    const tmp = b;
    b = a + b;
    a = tmp;
  }
  return b;
}

startTime = performance.now();
console.log(climbingStairsDPComp(climbingNum));
endTime = performance.now();
console.log("方案五运行时间：", endTime - startTime);
