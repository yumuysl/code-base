//双向链表的封装

//定义节点类
class Node {
  constructor(element) {
    this.element = element;
    this.prov = null;
    this.next = null;
  }
}

//定义链表类
class Doublelink {
  //定义私有变量
  constructor() {
    this.head = null; //首部头节点
    this.tail = null; //尾部头节点
    this.count = 0; //统计链表长度
  }

  //遍历到目标索引
  getIndexNext(index) {
    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current.next;
    }
    return current;
  }

  getIndexProv(index) {
    let current = this.tail;
    for (let i = 0; i < index; i++) {
      current = current.prov;
    }
    return current;
  }

  //添加到尾部
  addnode(data) {
    let node = new Node(data);

    if (this.head == null) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node; //尾部节点后驱指向新节点
      node.prov = this.tail; //新节点先驱指向尾部
      this.tail = node; //更新指向尾部头节点的指针
    }
    this.count++;
    return true;
  }

  //插入到指定位置，插入索引从0开始而不是1
  insert(place, data) {
    if (place >= 0 && place < this.count) {
      let node = new Node(data);
      //为缩短路径，对半分，靠近哪边从哪边开始
      if (place <= (this.count - 1) / 2) {
        let current = this.getIndexNext(place);
        if (place == 0) {
          node.next = current;
          current.prov = node;
          this.head = node;
        } else {
          let prenode = this.getIndexNext(place - 1);
          node.next = current;
          node.prov = prenode;
          current.prov = node;
          prenode.next = node;
        }
      } else {
        place = this.count - 1 - place;
        let current = this.getIndexProv(place);
        if (place == 0) {
          node.next = current;
          node.prov = current.prov;
          current.prov = node;
        } else {
          let prenode = this.getIndexProv(place + 1);
          node.next = current;
          node.prov = prenode;
          current.prov = node;
          prenode.next = node;
        }
      }

      this.count++;
      return true;
    } else {
      return "插入索引超出范围，请用addnode()方法";
    }
  }

  //删除，查找从head开始
  remove(index) {
    if (index >= 0 && index < this.count) {
      let current = this.head;

      //删除也可以和上述插入一样，对半分找到后删除，此处不打算采用此方法
      if (this.count === 1) {
        this.head = null;
        this.tail = null;
      } else if (index === 0 && this.count != 1) {
        this.head = current.next;
        this.head.prov = null;
      } else if (index === this.count - 1 && this.count != 1) {
        current = this.tail;
        this.tail = current.prov;
        current.prov = null;
        this.tail.next = null;
      } else {
        let prenode = null;
        for (let i = 0; i < index; i++) {
          prenode = current;
          current = current.next;
        }
        prenode.next = current.next;
        current.next.prov = prenode;
      }

      this.count--;
      return current.element;
    } else {
      return "超出范围";
    }
  }

  //更新
  update(index, data) {
    if (index >= 0 && index < this.count) {
      let current = this.getIndexNext(index);
      current.element = data;

      return true;
    } else {
      return "超出范围，无法更改";
    }
  }

  //查找
  getFindData(index) {
    let current = this.getIndexNext(index);
    return current.element;
  }

  //清空
  clear() {
    this.head = null;
    this.tail = null;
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

const double = new Doublelink();

for (let i = 0; i < 5; i++) {
  double.addnode(i * 10);
}
console.log("double，插入索引从0开始");
console.log(double);

