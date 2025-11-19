import { NaryNode } from "./NaryNode";
export class NaryTree {
  constructor(root) {
    this.root = root;
  }
  traverseDFS(node = this.root, depth = 0) {
    console.log("-".repeat(depth) + node.title);
    node.children.forEach((child) => this.traverseDFS(child, depth + 1));
  }
}