type MyFunc = (txt: string) => void;

const hello: MyFunc = function (txt) {
  console.log("hello " + txt);
};

hello("world"); // hello world

let add: {
  (x: number, y: number): number;
};

add = function (x, y) {
  return x + y;
};

console.log(add(1, 2)); // 3

function buildName(firstName: string, lastName?: string) {
  if (lastName) {
    return firstName + " " + lastName;
  } else {
    return firstName;
  }
}
let tomcat = buildName("Tom", "Cat");
let tom = buildName("Tom");
console.log(tomcat, tom);

function push(array: any[], ...items: any[]) {
  items.forEach(function (item) {
    array.push(item);
  });
}

let myArray: number[] = [];
push(myArray, 1, 2, 3);
console.log("myArray: ", myArray); // myArray:  [ 1, 2, 3 ]

//函数重载
function reverse(x: number): number;
function reverse(x: string): string;
function reverse(x: number | string): number | string | void {
  if (typeof x === "number") {
    return Number(x.toString().split("").reverse().join(""));
  } else if (typeof x === "string") {
    return x.split("").reverse().join("");
  }
}

export {};

