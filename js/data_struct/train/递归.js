function handleNum(num, resultObj) {
  if (num <= 1) {
    return; // 基线条件：num≤1时停止递归
  }
  resultObj.value *= num; // 直接修改引用对象的属性
  handleNum(num - 1, resultObj); // 递归调用，传递同一对象的引用
}

function init(num) {
  if (num < 0) {
    return "error：阶乘数需大于零";
  }

  // 将result包装为对象，实现引用传递
  let resultObj = { value: 1 };

  // 仅当num>1时需要递归计算
  if (num > 1) {
    handleNum(num, resultObj);
  }

  return resultObj.value; // 从对象中提取最终结果
}

const myNum = 5;
console.log(init(myNum)); // 输出：120
