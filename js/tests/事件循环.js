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
  console.log("w0--微任务");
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
