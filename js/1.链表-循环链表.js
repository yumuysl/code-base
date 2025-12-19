//循环链表（单向）的封装

//定义节点类
class Node {
  constructor(element) {
    this.element = element;
    this.next = null;
  }
}

//定义链表类
class Cirlink {
  //定义私有变量
  constructor() {
    this.head = null;  //头节点
    this.count = 0;  //统计链表长度
  }

  //遍历到目标索引
  getindex(index) {
    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current.next;
    }
    return current;
  }

  //添加到尾部
  addnode(data) {
    let node = new Node(data);
    let current = null;
    if (this.head == null) {
      this.head = node;
    } else {
      current = this.getindex(this.count - 1)
      current.next = node;
    }
    node.next = this.head;
    this.count++;
    return true;
  }

  //插入到指定位置
  insert(place, data) {
    if (place >= 0 && place < this.count) {
      let node = new Node(data)
      let current = this.getindex(place);
      
      if(place == 0){
        node.next = current;
        this.head = node;
        current = this.getindex(this.count-1)
        current.next = this.head;
      }else{
        let prenode = this.getindex(place-1);
        node.next = current;
        prenode.next = node;
      }
  
      this.count++;
      return true;
    } else {
      return "插入索引超出范围，请用addnode()方法";
    }
  }


  //删除
  remove(index) {
    if (index >= 0 && index < this.count) {
      let current = this.head;

      if (index === 0) {
        this.head = current.next;
        current = this.getindex(this.count - 1)
        current.next = this.head;
      } else {
        let prenode = null;

        for (let i = 0; i < index; i++) {
          prenode = current;
          current = current.next;
        }

        prenode.next = current.next
      }

      this.count--;
      return current;
    } else {
      return "超出范围";
    }
  }


  //更新
  update(index, data) {
    if (index >= 0 && index < this.count) {

      let current = this.getindex(index)
      current.element = data;

      return true;
    } else {
      return "超出范围，无法更改"
    }
  }

  //查找
  getFindData(index) {
    let current = this.getindex(index);
    return current.element;
  }

  //清空
  clear() {
    this.head = null;
    this.count = 0;
    return true;
  }

  //链表长度
  size() {
    return this.count;
  }

  //是否为空
  isEmpty() {
    return this.count === 0;
  }

  //判断任意类型数值是否相等
  isEquip(a, b) {
    //第一种：图个方便，可以a===b
    //第二种：此处如果转化成字符串比较，则出现对象{"d": 1, "m":2}与对象{"m":2, "d":1}不等而出错
    return JSON.stringify(a) === JSON.stringify(b);
    //第三种：如果实在介意，可以用imumutable这个库判断任意类型数据是否相等
  }

  //查找链表是否存在某个值，如果存在返回索引
  indexOf(value) {
    let current = this.head;
    for (let i = 0; i < this.count; i++) {
      if (this.isEquip(current.element, value)) {
        return "存在，索引为：" + i;
      }
      current = current.next;
    }
    return "不存在";
  }

}


const myCir = new Cirlink();

for (let i = 0; i < 8; i++) {
  myCir.addnode(i + 1);
}
console.log("myCir");
console.log(myCir);

