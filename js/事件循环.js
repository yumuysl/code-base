function first() {
  setTimeout(() => {
    console.log("s1--宏任务");
    Promise.resolve().then(() => {
      console.log("s1.w1 --微任务");
    });
    Promise.resolve().then(() => {
      console.log("s1.w2 --微任务");
    });
  });

  Promise.resolve().then(() => {
    console.log("w--微任务");
    setTimeout(() => {
      console.log("s2--宏任务");
      Promise.resolve().then(() => {
        console.log("s2.w1--微任务");
      });
      Promise.resolve().then(() => {
        console.log("s2.w2--微任务");
      });
    });
    setTimeout(() => {
      console.log("s3--宏任务");
    });
  });

  console.log("同步代码");
  console.log("系统环境：", process.env);
}

function second() {
  console.log("start");
  setImmediate(() => {
    console.log("setImmediate");
    console.log("内存使用情况2：", process.memoryUsage());
  });
  process.nextTick(() => console.log("nextTick"));
  console.log("内存使用情况：", process.memoryUsage());
  console.log("end");
  // 输出顺序：start -> end -> nextTick -> setImmediate
}

second();
