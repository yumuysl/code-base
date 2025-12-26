// 定义链表节点类
class ListNode<T> {
  value: T;
  next: ListNode<T> | null = null;

  constructor(value: T) {
    this.value = value;
  }
}

// 定义链表管理类
class LinkedList<T> {
  private head: ListNode<T> | null = null;
  private size: number = 0;

  // 尾部追加节点（O(n)）
  append(value: T): void {
    const newNode = new ListNode(value);
    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next) {
        current = current.next;
      }
      current.next = newNode;
    }
    this.size++;
  }

  // 指定位置插入节点（O(n)）
  insert(value: T, position: number): boolean {
    if (position < 0 || position > this.size) return false;

    const newNode = new ListNode(value);
    if (position === 0) {
      newNode.next = this.head;
      this.head = newNode;
    } else {
      let previous = this.getNode(position - 1);
      newNode.next = previous!.next;
      previous!.next = newNode;
    }
    this.size++;
    return true;
  }

  // 删除指定位置节点（O(n)）
  removeAt(position: number): T | null {
    if (position < 0 || position >= this.size) return null;

    let removedValue: T;
    if (position === 0) {
      removedValue = this.head!.value;
      this.head = this.head!.next;
    } else {
      const previous = this.getNode(position - 1);
      removedValue = previous!.next!.value;
      previous!.next = previous!.next!.next;
    }
    this.size--;
    return removedValue;
  }

  // 根据值删除节点（O(n)）
  remove(value: T): T | null {
    const index = this.indexOf(value);
    return index !== -1 ? this.removeAt(index) : null;
  }

  // 查找值对应的索引（O(n)）
  indexOf(value: T): number {
    let current = this.head;
    let index = 0;
    while (current) {
      if (current.value === value) return index;
      current = current.next;
      index++;
    }
    return -1;
  }

  // 获取指定位置的值（O(n)）
  get(position: number): T | null {
    if (position < 0 || position >= this.size) return null;
    return this.getNode(position)?.value ?? null;
  }

  // 遍历链表并输出（O(n)）
  traverse(): void {
    let current = this.head;
    const values: T[] = [];
    while (current) {
      values.push(current.value);
      current = current.next;
    }
    console.log(values.join(" -> "));
  }

  // 判断链表是否为空（O(1)）
  isEmpty(): boolean {
    return this.size === 0;
  }

  // 获取链表长度（O(1)）
  getLength(): number {
    return this.size;
  }

  // 私有方法：获取指定位置节点（O(n)）
  private getNode(position: number): ListNode<T> | null {
    if (position < 0 || position >= this.size) return null;

    let current = this.head;
    let index = 0;
    while (index++ < position && current) {
      current = current.next;
    }
    return current;
  }
}

// 测试示例
const list = new LinkedList<number>();
list.append(1); // 链表: 1
list.append(3); // 链表: 1 -> 3
list.insert(2, 1); // 在位置1插入2 → 链表: 1 -> 2 -> 3
list.traverse(); // 输出: 1 -> 2 -> 3
list.removeAt(0); // 删除位置0 → 返回1
list.remove(3); // 删除值为3的节点 → 返回3
console.log(list.get(0)); // 获取位置0的值 → 输出: 2
console.log(list.indexOf(2)); // 查找2的索引 → 输出: 0
console.log(list.isEmpty()); // 是否为空 → false

export {};
