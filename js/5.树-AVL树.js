// class Node{
//   constructor(data){
//     this.value = data;
//     this.left = null;
//     this.right = null;
//     this.height = 0;
//   }
// }

// class AVLtree{
//   constructor(data){
//     this.node = new Node(data)
//   }

//   //获取节点高度
//   #getheight(node){
//     return node == null ? -1 : node.height;
//   }

//   //更新节点高度
//   #updateHeight(node){
//     node.height = Math.max(this.#getheight(node.left), this.#getheight(node.right)) + 1;
//   }

//   //更新所有节点高度
//   // #updateAllHeight(node){
//   //   if(node.left != null)
//   //     this.#updateAllHeight(node.left);

//   //   if(node.right != null)
//   //     this.#updateAllHeight(node.right);

//   //   return this.#updateHeight(node);
//   // }

//   //获取节点平衡因子：平衡因子 = 左节点高度 - 右节点高度，要求平衡因子绝对值小于等于1
//   #getBalaceFac(node){
//     if(node == null){
//       return 0;
//     }
//     return  this.#getheight(node.left) - this.#getheight(node.right);
//   }

//   //右旋
//   #rightTurn(node){
//     let leftChild = node.left;
//     let grandChild = leftChild.right;
//     leftChild.right = node;
//     node.left = grandChild;

//     //更新节点高度
//     this.#updateHeight(node);
//     this.#updateHeight(leftChild);
//     // this.#updateAllHeight(this.node);
//     return leftChild;
//   }

//   //左旋
//   #leftTurn(node){
//     let rightChild = node.right;
//     let grandChild = rightChild.left;
//     rightChild.left = node;
//     node.right = grandChild;

//     //更新节点高度
//     this.#updateHeight(node);
//     this.#updateHeight(rightChild);
//     // this.#updateAllHeight(this.node);
//     return rightChild;
//   }

//   //先右旋后左旋
//   #firstRightAfterLelf(node){
//     this.#rightTurn(node.right);
//     return this.#leftTurn(node);
//   }

//   //先左旋后右旋
//   #firstLeftAfterRight(node){
//     this.#leftTurn(node.left);
//     return this.#rightTurn(node);
//   }

//   //集合使用：执行旋转操作使子树平衡
//   toBalantTree(node){
//     const balanceFac = this.#getBalaceFac(node);
//     console.log("平衡因子", balanceFac);
//     if(balanceFac > 1){
//       //树左偏
//       if(this.#getBalaceFac(node.left) >= 0){
//         console.log("右旋：", node.value);
//         //右旋
//         return this.#rightTurn(node);
//       } else{
//         console.log("先左旋后右旋：", node.value);
//         //先左旋后右旋
//         return this.#firstLeftAfterRight(node);
//       }
//     }

//     if(balanceFac < -1){
//       //树右偏
//       if(this.#getBalaceFac(node.right) < 0){
//         console.log("左旋：", node.value);
//         //左旋
//         return this.#leftTurn(node);
//       } else{
//         console.log("先右旋后左旋：", node.value);
//         //先右旋后左旋：
//         return this.#firstRightAfterLelf(node);
//       }
//     }

//     return node;
//   }


//   insert(data){
//     if(this.node == null){
//       this.node = new Node(data);
//       // this.#updateAllHeight(this.node);
//       this.#updateHeight(this.node);
//       return true;
//     }else{
//       let current = this.node;
//       let provent = this.node;
//       let flag = null;
//       while(current != null){
//         provent = current;
//         if(current.value > data){
//           flag = 0;
//           current = current.left;
//         }else if(current.value < data){
//           flag = 1;
//           current = current.right;
//         }else{
//           return "error: 重复插入";
//         }
//       }
//       current = new Node(data);
//       flag == 0? provent.left = current : provent.right = current;

//       //this.#updateAllHeight(this.node);
//       this.#updateHeight(current);
//       // this.#updateAllHeight(this.node);
//       this.toBalantTree(this.node);
//       console.log("插入", current.value);
//       return true;
//     }
//   }

// }

// let avlTree = new AVLtree(4);
// avlTree.insert(3);
// avlTree.insert(2);
// avlTree.insert(1);
// avlTree.insert(5);
// console.log("平衡树：",avlTree);

// // avlTree.updateAllNode(avlTree);
// // console.log("平衡后的树：",avlTree);


// AVL树节点
class AVLNode {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
    this.height = 1;
  }
}

// AVL树
class AVLTree {
  constructor() {
    this.root = null;
  }

  // 获取节点高度
  getHeight(node) {
    if (!node) return 0;
    return node.height;
  }

  // 获取节点平衡因子
  getBalanceFactor(node) {
    if (!node) return 0;
    return this.getHeight(node.left) - this.getHeight(node.right);
  }

  // 右旋
  rotateRight(node) {
    const left = node.left;
    const rightOfLeft = left.right;
    left.right = node;
    node.left = rightOfLeft;
    node.height = Math.max(this.getHeight(node.left), this.getHeight(node.right)) + 1;
    left.height = Math.max(this.getHeight(left.left), this.getHeight(left.right)) + 1;
    return left;
  }

  // 左旋
  rotateLeft(node) {
    const right = node.right;
    const leftOfRight = right.left;
    right.left = node;
    node.right = leftOfRight;
    node.height = Math.max(this.getHeight(node.left), this.getHeight(node.right)) + 1;
    right.height = Math.max(this.getHeight(right.left), this.getHeight(right.right)) + 1;
    return right;
  }

  // 先左旋后右旋
  rotateLeftRight(node) {
    node.left = this.rotateLeft(node.left);
    return this.rotateRight(node);
  }

  // 插入节点
  insert(value) {
    this.root = this._insert(this.root, value);
  }

  _insert(node, value) {
    if (!node) return new AVLNode(value);
    if (value < node.value) {
      node.left = this._insert(node.left, value);
    } else if (value > node.value) {
      node.right = this._insert(node.right, value);
    } else {
      return node;
    }
    node.height = Math.max(this.getHeight(node.left), this.getHeight(node.right)) + 1;
    const balanceFactor = this.getBalanceFactor(node);
    if (balanceFactor > 1 && value < node.left.value) {
      return this.rotateRight(node);
    }
    if (balanceFactor < -1 && value > node.right.value) {
      return this.rotateLeft(node);
    }
    if (balanceFactor > 1 && value > node.left.value) {
      return this.rotateLeftRight(node);
    }
    return node;
  }
}

let avlTree = new AVLTree();
avlTree.insert(4);
avlTree.insert(3);
avlTree.insert(2);
avlTree.insert(1);
avlTree.insert(5);
console.log("平衡树：",avlTree);