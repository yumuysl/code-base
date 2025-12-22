class Node{
  constructor(data){
    this.value = data;
    this.left = null;
    this.right = null;
  }
}

//二叉树
class BinaryTree{
  #root;
  #length = 0;

  //第一种查找方式（有些繁琐）：递归
  #findwhere(data, current){
    if(data > current.value){
      //右节点:1
      if(current.right != null){
        return this.#findwhere(data, current.right);
      }else{
        return [current,2];
      }
    }else if(data < current.value){
      //左节点:0
      if(current.left != null){
        return this.#findwhere(data, current.left);
      }else{
        return [current,1];
      }
    }else{
      return [current,0];
    }
  }

  //中序遍历
  #midOrder(root,callback){
    if(root !== null){
      this.#midOrder(root.left,callback);
      callback(root.value);
      this.#midOrder(root.right,callback);
    }
    
  }

  //添加节点
  insert(nodeValue){
    if(this.#length == 0){
      this.#root = new Node(nodeValue);
    }else{
      let node = new Node(nodeValue);
      let current = this.#findwhere(node.value, this.#root);
      if(current[1] == 1){
        current[0].left = node;
      }else if(current[1] == 2){
        current[0].right = node;
      }else{
        return "数值重复";
      }
    }
    this.#length++;
    return "已添加";
  }

  //删除节点
  remove(data){
    //第二种查找方式：循环（但要注意break）
    let current = this.#root;
    let prover = null;

    while(current !== null){
      if(current.value === data)  break;
      prover =  current;   //标记前一个节点
      if(current.value < data){
        current = current.right;
      }else{
        current = current.left;
      }
    }

    //console.table(prover)
    //当current子节点为0或1时
    if( current.left == null || current.right == null ){
      let child = current.left == null ? current.right : current.left;
      if(current != this.#root){
        if(prover.left == current){
          prover.left = child;
        }else{
          prover.right = child;
        }
      }else{
        this.#root = current;
      }
    }else{ //当current子节点为2时，找到中序遍历该节点的下一个节点
      let midOrderNode = current.right;
      while(midOrderNode != null){
        if(midOrderNode.left == null) break;
        midOrderNode = midOrderNode.left;
      }
      this.remove(midOrderNode.value);
      current.value = midOrderNode.value;
      this.#length++;     // 由于上面调用remove递归会重复减一，但实际上是替换，加1减2
    }

    if(this.#length >0){
      this.#length --;
    }
  }

  //排序：通过中序遍历可以得到升序列表
  sort(){
    let dataArray = [];
    this.#midOrder(this.#root,function(value){
      dataArray.push(value);
    });
    return dataArray;
  }


}

let mytree = new BinaryTree();

//假数据
for(let i=0; i<10; i++){
  mytree.insert(Math.floor(Math.random()*100));
}

// mytree.insert(88)
// mytree.insert(79)
// mytree.insert(8)
// mytree.insert(81)
// mytree.insert(2)
// mytree.insert(25)
// mytree.insert(58)
// mytree.insert(54)
// mytree.insert(72)

