//双端队列

class QueueDoube {
  #qulist = {}; //队列
  #firnum = 0; //标记队头
  #endnum = 0; //标记队尾（队列大小）

  //队头入队
  frontAdd(data) {
    //如果队列为空
    // if(this.isEmpty()){
    //   this.#endnum ++
    // }
    this.#firnum--;
    this.#qulist[this.#firnum] = data;

    return true;
  }

  //队头出队
  frontDel() {
    if (this.isEmpty()) {
      return true;
    }
    delete this.#qulist[this.#firnum];
    this.#firnum++;
    return true;
  }

  //队尾入队
  endAdd(data) {
    this.#qulist[this.#endnum] = data;
    this.#endnum++;
    return true;
  }

  //队尾出队
  endDel() {
    if (this.isEmpty()) {
      return true;
    }
    delete this.#qulist[this.#endnum - 1];
    this.#endnum--;
    return true;
  }

  //返回队头
  getfront() {
    return this.#qulist[this.#firnum];
  }

  //返回队尾
  getend() {
    return this.#qulist[this.#endnum - 1];
  }
  //队列是否为空
  isEmpty() {
    return this.size() === 0;
  }

  //队列大小
  size() {
    return this.#endnum - this.#firnum;
  }

  //转为数组
  toString() {
    return JSON.stringify(this.#qulist);
    //return Object.values(this.#qulist).join(" ")
  }
}

let queue = new QueueDoube();

queue.frontAdd(1);
queue.frontAdd(2);
queue.frontAdd(3);

queue.endAdd(4);
queue.endAdd(5);

queue.endDel();
queue.frontDel();
console.log(queue.toString());

