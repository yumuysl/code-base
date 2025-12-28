const root = {};

function treeNode(data) {
  return {
    value: data,
    left: null,
    right: null,
  };
}

//广度优先搜索
function traverseGuangdu(father, target) {
  if (father.value > target) {
    if (father.left === null) {
      return father;
    }
    traverseGuangdu(father.left, target);
  } else {
    if (father.right === null) {
      return father;
    }
    traverseGuangdu(father.right, target);
  }
}

function insertNode(data) {
  if (root.value === undefined) {
    return treeNode(data);
  }

  traverseGuangdu(root, target);
}
