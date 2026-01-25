let myObj = {
  name: "jack",
  age: 8,
  [Symbol.iterator]() {
    let self = this;
    return {
      next() {
        return {
          value: self.age++,
          done: false,
        };
      },
    };
  },
};

for (let item in myObj) {
  console.log(myObj[item]);
}
