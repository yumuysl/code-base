const objData: {
  x: number;
  y: number;
  add(x: number, y: number): number;
  // 或者写成
  // add: (x:number, y:number) => number;
} = {
  x: 1,
  y: 1,
  add(x, y) {
    return x + y;
  },
};

console.log(objData.add(1, 2)); // 3
console.log(objData.add(1, 2)); // 3
console.log(objData.add(1, 2)); //

//export {};
