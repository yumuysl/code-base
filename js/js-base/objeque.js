//使用哈希表判断对象是否存在

const weakset = new WeakSet();
const obj1 = {
  value: 1,
  next: null,
};

const obj2 = {
  value: 1,
  next: null,
};

weakset.add(obj1);
console.log(weakset.has(obj1));
