import { Node } from "../tree.js";

export function widthLevel(root) {
  const widths = [0];
  const queue = [root, "s"];

  while (queue.length > 1) {
    const node = queue.shift();

    if (node === "s") {
      widths.push(0);
      queue.push("s");
    } else {
      queue.push(...node.children);
      widths[widths.length - 1]++;
    }
  }

  return widths;
}

// const root = new Node(10);

// const first = root.add(12);
// root.add(7);
// const last = root.add(9);

// first.add(4);
// last.add(5);

const root = new Node(10);
const first = root.add(12);
root.add(7);
const last = root.add(9);

// add children to the first child
first.add(100);
first.add(-1);
first.add(4);

// add children to the last child

last.add(5);
last.add(70);

const widths = widthLevel(root);

console.log(widths);
