import { TreeNode } from "./TreeNode";

export class BinaryTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const newNode = new TreeNode(value);
    if (!this.root) {
      this.root = newNode;
      return;
    }
    this._insertNode(this.root, newNode);
  }

  _insertNode(node, newNode) {
    if (newNode.value < node.value) {
      if (!node.left) node.left = newNode;
      else this._insertNode(node.left, newNode);
    } else if (newNode.value > node.value) {
      if (!node.right) node.right = newNode;
      else this._insertNode(node.right, newNode);
    }
  }

  inorder(node = this.root) {
    if (!node) return [];
    return [...this.inorder(node.left), node.value, ...this.inorder(node.right)];
  }

  preorder(node = this.root) {
    if (!node) return [];
    return [node.value, ...this.preorder(node.left), ...this.preorder(node.right)];
  }

  postorder(node = this.root) {
    if (!node) return [];
    return [...this.postorder(node.left), ...this.postorder(node.right), node.value];
  }

  contains(value, node = this.root) {
    if (!node) return false;
    if (value === node.value) return true;
    return value < node.value
      ? this.contains(value, node.left)
      : this.contains(value, node.right);
  }
}