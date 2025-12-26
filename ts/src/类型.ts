// 联合类型与枚举
let userId: number | string = "user_123"; // 联合类型：允许变量为number或string[1,3](@ref)
userId = 1001; // 合法

// 元组：固定长度和类型的数组[1,5](@ref)
let userInfo: [string, number] = ["Alice", 30];

// 枚举：定义命名常量集合[1,3](@ref)
enum Status {
  Success = 200,
  NotFound = 404,
}

let obj: { foo: string } & { bar: string };

obj = {
  foo: "hello",
  bar: "world",
};

type T = number | string;

let a: number = 1;
let b: T = a;

export {};
