class Queue{
  #qulist = {}  //队列
  #firnum = 0   //标记队头
  #endnum = 0  //标记队尾（队列大小）

  //入队
  addsome(data){
    this.#qulist[this.#endnum] = data
    this.#endnum ++
    return true
  }

  //出队
  delone(){
    let tmp = this.#qulist[this.#firnum]
    delete this.#qulist[this.#firnum]
    this.#firnum ++
    return tmp
  }

  //获取队头
  getfront(){
    return this.#qulist[this.#firnum]
  }

  //队列是否为空
  isEmpty(){
    return this.#qulist.length === 0
  }

  //队列大小
  size(){
    return this.#endnum - this.#firnum
  }

  //转为字符串
  toString(){
    //return JSON.stringify(this.#qulist)
    return Object.values(this.#qulist).join(" ")
  }
}

let myqueue = new Queue()

myqueue.addsome(1)
myqueue.addsome(2)
myqueue.addsome(3)
myqueue.addsome(4)
myqueue.addsome(5)
//myqueue.delone()
myqueue.delone()
console.log(myqueue.isEmpty())