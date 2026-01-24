function idMaker() {
  let index = 0;

  return {
    next() {
      return {
        value: {
          add: ++index,
          reduce: --index,
        },
        done: false,
      };
    },
  };
}

let it = idMaker();
console.log(it.next().value.add); // 0
console.log(it.next().value.reduce); // 1
console.log(it.next().value.reduce); // 1
console.log(it.next().value.add); // 0
