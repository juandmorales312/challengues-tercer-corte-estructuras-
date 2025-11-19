export class NaryNode {
  constructor(title, link, component) {
    this.title = title;
    this.link = link;
    this.component = component;
    this.children = [];
  }
  addChild(childNode) {
    this.children.push(childNode);
  }
}