function gerReasult(numlist, target) {
  const resultList = [];
  const memList = new Map();
  numlist.forEach((value, index) => {
    console.log(index, value);
    if (memList.has(target - value)) {
      resultList.push(index);
      resultList.push(memList.get(target - value));
    }
    memList.set(value, index);
  });
  console.log("memlist", memList);
  return resultList.sort();
}

const arr = [3, 6, 4, 5, 7];
const num = 10;
console.log("结果：", gerReasult(arr, num));
