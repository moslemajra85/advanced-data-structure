export class Node {
  constructor(data) {
    this.data = data;
    this.children = [];
  }

  add(data) {
    const node = new Node(data);
    this.children.push(node);
    return node;
  }

  remove(data) {
    // look for the  the node having the provided data

    const targetNode = this.children.find((child) => child.data === data);

    // calculate the node index

    const index = this.children.indexOf(targetNode);

    // remove that node using splice method

    this.children.splice(index, 1);
  }
}

export class Tree {
  constructor() {
    this.root = null;
  }

  traverseBF(fn) {
    const array = [this.root];

    while (array.length) {
      const node = array.shift();
      array.push(...node.children);

      fn(node);
    }
  }

  traverseDF(fn) {

     const array = [this.root];

    while (array.length) {
      const node = array.shift();
      array.unshift(...node.children);
      fn(node);
    }
  }
}
