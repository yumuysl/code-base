class A {
  greet(name?: string) {
    console.log("Hello, world!");
  }
}

class B extends A {
  greet(name?: string) {
    if (name === undefined) {
      super.greet();
    } else {
      console.log(`Hello, ${name}`);
    }
  }
}

export {};

