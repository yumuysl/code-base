//生成链表
const node = (value) => {
  return {
    id: Symbol(value), //唯一id值，用于在哈希表中检测是否存在该节点
    value: value,
    next: null,
  };
};

export function getLink(link, isCycle = false) {
  let mylink = {
    length: 0,
    data: null,
  };

  for (let i = 0; i < link.length; i++) {
    if (mylink.length === 0) {
      mylink.data = node(link[i]);
    } else {
      let current = mylink.data;
      while (current.next !== null) {
        current = current.next;
      }
      current.next = node(link[i]);
    }
    mylink.length++;
  }

  if (isCycle) {
    let pos = Math.floor(link.length / 2) - 1;
    let cur = mylink.data;
    let step = 0;
    while (step <= pos) {
      cur = cur.next;
      ++step;
    }

    let tail = mylink.data;
    while (tail.next !== null) {
      tail = tail.next;
    }

    tail.next = cur;
    mylink.length = null;
  }

  return mylink;
}
