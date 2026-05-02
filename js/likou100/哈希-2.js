//哈希：字母异位词分组
function strArr(arr) {
  let map = new Map();
  arr.forEach((element) => {
    const sortStr = element.split("").sort().join("");
    if (!map.has(sortStr)) {
      map.set(sortStr, []);
    }
    map.get(sortStr).push(element);
  });
  return Array.from(map.values());
}

const test1 = ["eat", "tea", "tan", "ate", "nat", "bat"];
console.log("test1: ", strArr(test1));

const test2 = [""];
console.log("test2: ", strArr(test2));

const test3 = ["a"];
console.log("test3: ", strArr(test3));
