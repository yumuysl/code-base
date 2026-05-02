//哈希：两数之和，返回索引
function haxiSum(arr, target) {
  let valueMap = new Map();
  let result = [];
  arr.forEach((element, index) => {
    const value = target - element;
    if (valueMap.has(element)) {
      result.push(valueMap.get(element));
      result.push(index);
    } else {
      valueMap.set(value, index);
    }
  });
  return result;
}

const target = 10;

const test1 = [1, 3, 5, 5, 7, 9];
console.log("test1: ", haxiSum(test1, target));

const test2 = [1, 3, 5, 7, 9];
console.log("test2: ", haxiSum(test2, target));

const test3 = [1, 2, 5, 7, 9];
console.log("test3: ", haxiSum(test3, target));
