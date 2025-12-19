class Queue{
  #qulist = []

  //入队
  push(data){
    return this.#qulist.push(data)
  }

  //出队
  shift(){
    return this.#qulist.shift()
  }

  //获取队头
  front(){
    return this.#qulist.at(0)
  }

  //队是否为空
  isEmity(){
    return this.#qulist.length === 0
  }

  //清空队列
  clear(gdfg){
    return this.#qulist = []
  }

  //队列大小
  size(){
    return this.#qulist.length
  }

  //转为字符串
  toString(){
    return this.#qulist.join(" ")
  }
}

let myqueue = new  Queue()

myqueue.push(1)
myqueue.push(2)
myqueue.push(3)
myqueue.push(4)
myqueue.push(5)

myqueue.shift()
myqueue.push(12)
console.log(myqueue.toString())