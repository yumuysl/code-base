//广度优先算法
function guangduGet(root) {
  const result = [];
  result.push(root);
  let currentNode = null;
  while (result.length === 0) {
    currentNode = result.pop();
    if (!!currentNode.left) {
      result.push(currentNode.left);
    }
    if (!!currentNode.right) {
      result.push(currentNode.result);
    }
  }
}

//深度优先算法-前序遍历

//深度优先算法-中序遍历
//深度优先算法-后序遍历
