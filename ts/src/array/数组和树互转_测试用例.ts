import { arrayToTree, treeToArray } from "./数组和树互转";

/**
 * 测试示例 - 至少3层嵌套的数组转树和树转数组
 */
function testTreeFunctions() {
  // 示例数组数据，包含3层嵌套
  const flatArray = [
    { id: 1, name: "Level 1", parentId: null },
    { id: 2, name: "Level 1-1", parentId: 1 },
    { id: 3, name: "Level 1-2", parentId: 1 },
    { id: 4, name: "Level 1-1-1", parentId: 2 },
    { id: 5, name: "Level 1-1-2", parentId: 2 },
    { id: 6, name: "Level 1-1-1-1", parentId: 4 }, // 第4层嵌套
    { id: 7, name: "Level 1-2-1", parentId: 3 },
  ];

  // 数组转树
  const tree = arrayToTree(flatArray);
  console.log("数组转树结果:", JSON.stringify(tree, null, 2));

  // 树转数组
  const array = treeToArray(tree);
  console.log("树转数组结果:", array);

  // 使用自定义字段名
  const customFlatArray = [
    { uid: "a", name: "Custom Level 1", pid: "root" },
    { uid: "b", name: "Custom Level 1-1", pid: "a" },
    { uid: "c", name: "Custom Level 1-1-1", pid: "b" },
  ];

  const customTree = arrayToTree(customFlatArray, {
    idKey: "uid",
    parentIdKey: "pid",
    childrenKey: "subItems",
    rootId: "root",
  });
  console.log("自定义字段数组转树结果:", JSON.stringify(customTree, null, 2));
}

testTreeFunctions();
