namespace ArrayTypes {
  const arr = [];
  arr.push(123);
  arr.push("abc");

  console.log(arr, typeof arr);

  let fibonacci: (number | string)[] = [1, 1, 2, 3, 5];
  fibonacci.push("8");
  console.log("fiboncci", fibonacci);

  let maptest: number[] = fibonacci.map((item) =>
    typeof item === "number" ? item * 2 : -1,
  );
  console.log("maptest", maptest);

  interface NumberArray {
    [index: number]: number | undefined;
  }
  let arr_next: NumberArray = [1, 1, 2, 3, 5];
  console.log(arr_next);
}

export {};
