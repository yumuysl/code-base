//生成链表
const node = (value) => {
  return {
    value: value,
    next: null,
  };
};

export function getLink(link) {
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

  return mylink;
}
