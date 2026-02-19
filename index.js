import { Node, Tree } from "./tree.js";

const node = new Node(20);

const first = node.add(10);
node.add(100);
node.add(17);

first.add(2);
first.add(-1);
first.add(7);

console.log(node);


const tree = new Tree()
tree.root = node


tree.traverseBF((node) => console.log(node.data))
