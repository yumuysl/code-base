/**
 * 树结构工具函数
 * 提供数组转树和树转数组的功能
 */

/**
 * 通用树节点接口
 */
export interface TreeNode {
  id: number | string;
  parentId: number | string | null;
  children?: TreeNode[];
  [key: string]: any;
}

/**
 * 数组转树结构函数
 * 将扁平数组转换为嵌套的树结构
 * @param items 扁平数组
 * @param options 配置选项
 * @param options.idKey id字段名，默认为'id'
 * @param options.parentIdKey 父id字段名，默认为'parentId'
 * @param options.childrenKey 子节点字段名，默认为'children'
 * @param options.rootId 根节点的父id值，默认为null
 * @returns 转换后的树结构数组
 */
export function arrayToTree<T extends Record<string, any>>(
  items: T[],
  options: {
    idKey?: keyof T;
    parentIdKey?: keyof T;
    childrenKey?: string;
    rootId?: any;
  } = {},
): TreeNode[] {
  const {
    idKey = "id",
    parentIdKey = "parentId",
    childrenKey = "children",
    rootId = null,
  } = options;

  // 创建id到节点的映射
  const itemMap = new Map<string, any>();
  // 存储根节点
  const rootItems: TreeNode[] = [];

  // 初始化映射
  items.forEach((item) => {
    const id = item[idKey];
    itemMap.set(id, { ...item, [childrenKey]: [] });
  });

  // 构建树结构
  items.forEach((item) => {
    const id = item[idKey];
    const parentId = item[parentIdKey];
    const currentItem = itemMap.get(id)!;

    if (parentId === rootId) {
      // 根节点
      rootItems.push(currentItem);
    } else {
      // 非根节点，添加到父节点的子节点列表中
      const parentItem = itemMap.get(parentId);
      if (parentItem) {
        parentItem[childrenKey].push(currentItem);
      }
    }
  });

  return rootItems;
}

/**
 * 树结构转数组函数
 * 将嵌套的树结构转换为扁平数组
 * @param tree 树结构数组
 * @param options 配置选项
 * @param options.childrenKey 子节点字段名，默认为'children'
 * @param options.includeChildren 是否包含子节点，默认为true
 * @returns 转换后的扁平数组
 */
export function treeToArray<T extends TreeNode>(
  tree: T[],
  options: {
    childrenKey?: keyof T;
    includeChildren?: boolean;
  } = {},
): T[] {
  const { childrenKey = "children", includeChildren = true } = options;

  const result: T[] = [];

  function traverse(node: T) {
    // 创建节点的副本，避免修改原节点
    const nodeCopy = { ...node };

    // 如果不包含子节点，则删除children字段
    if (!includeChildren && nodeCopy[childrenKey]) {
      delete nodeCopy[childrenKey];
    }

    result.push(nodeCopy);

    // 递归处理子节点
    if (
      node[childrenKey] &&
      Array.isArray(node[childrenKey]) &&
      node[childrenKey].length > 0
    ) {
      node[childrenKey]!.forEach((child: T) => traverse(child));
    }
  }

  // 遍历所有根节点
  tree.forEach((node) => traverse(node));

  return result;
}

/**
 * 深度优先搜索树结构
 * @param tree 树结构数组
 * @param callback 对每个节点执行的回调函数
 * @param options 配置选项
 * @param options.childrenKey 子节点字段名，默认为'children'
 * @param options.order 遍历顺序，'pre'为前序遍历，'post'为后序遍历，默认为'pre'
 */
export function traverseTree<T extends TreeNode>(
  tree: T[],
  callback: (node: T, index: number, parent: T | null) => void,
  options: {
    childrenKey?: keyof T;
    order?: "pre" | "post";
  } = {},
): void {
  const { childrenKey = "children", order = "pre" } = options;

  function dfs(node: T, index: number, parent: T | null = null) {
    if (order === "pre") {
      callback(node, index, parent);
    }

    if (node[childrenKey] && Array.isArray(node[childrenKey])) {
      (node[childrenKey] as T[]).forEach((child, childIndex) => {
        dfs(child, childIndex, node);
      });
    }

    if (order === "post") {
      callback(node, index, parent);
    }
  }

  tree.forEach((node, index) => dfs(node, index));
}

/**
 * 查找树中的节点
 * @param tree 树结构数组
 * @param predicate 判断函数，返回true表示找到目标节点
 * @param options 配置选项
 * @param options.childrenKey 子节点字段名，默认为'children'
 * @returns 找到的节点或undefined
 */
export function findNodeInTree<T extends TreeNode>(
  tree: T[],
  predicate: (node: T) => boolean,
  options: {
    childrenKey?: keyof T;
  } = {},
): T | undefined {
  const { childrenKey = "children" } = options;

  let result: T | undefined;

  function search(node: T): boolean {
    if (predicate(node)) {
      result = node;
      return true;
    }

    if (node[childrenKey] && Array.isArray(node[childrenKey])) {
      return (node[childrenKey] as T[]).some((child) => search(child));
    }

    return false;
  }

  tree.some((node) => search(node));
  return result;
}
