// push  入栈
// pop  出栈
// peek  输出栈顶
// isEmpty()  栈是否为空
// clear()  清空栈
// size()  栈大小
// toString()  把栈内元素转为字符串

class Stack{

  // constructor(){
  //   this.items = []
  // }

  // _items = []   // 默认规则 加下划线表示私有属性，调用它可以不加下划线，此方法不够安全，因为可以直接调用此数组进行操作，但我们希望只能通过下面的函数进行操作

  #items = []; // #items 是22年新出的js的私有属性，使用它必须加 “ # ”

  pop(data){
    this.#items.pop()
    return true
  };

  push(data){
    this.#items.push(data)
    return true
  }

  peek(){
    //return this.items[this.items.length-1]
    return this.#items.at(-1)  //新特性
  }

  isEmpty(){
    return this.#items.length === 0
  }

  size(){
    return this.#items.length
  }

  clear(){
    this.#items = []
    return true
  }

  toString(){
    return this.#items.join(" ")
  }
}

let stack = new Stack()
stack.push(1)
stack.push(2)
stack.push(3)
console.log(stack.toString())
console.log(stack.size())