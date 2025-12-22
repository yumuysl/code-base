/**
 * 本案例是牛客网在线练习标准输入输出方式
 */
const rl = require("readline").createInterface({ input: process.stdin });
let iter = rl[Symbol.asyncIterator]();
const readline = async () => (await iter.next()).value;

void (async function () {
  // Write your code here
  while ((line = await readline())) {
    let tokens = line.split(" ");
    if (tokens.length <= 1) {
      continue;
    }

    let a = parseInt(tokens[0]);
    let b = parseInt(tokens[1]);
    if (a === 0 && b === 0) {
      break;
    }
    console.log(a + b);
  }
})();
