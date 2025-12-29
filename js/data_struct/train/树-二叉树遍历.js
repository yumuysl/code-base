//广度优先算法
function guangduGet(root) {
  const result = [];
  const nodeList = [root];
  while (nodeList.length === 0) {
    let currentNode = nodeList.shift();
    result.push(currentNode.value);
    if (!!currentNode.left) {
      nodeList.push(currentNode.left);
    }
    if (!!currentNode.right) {
      nodeList.push(currentNode.result);
    }
  }
}

//深度优先算法-前序遍历

//深度优先算法-中序遍历
//深度优先算法-后序遍历
