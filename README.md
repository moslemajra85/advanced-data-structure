# Tree Width Algorithm

This project demonstrates an algorithm to compute the width of a tree at each level using a queue-based approach. The algorithm is described in detail below, along with an illustrative example and ASCII diagrams.

---

## Algorithm Overview

1. **Initialization**
   - Create a `counters` array with a single zero element:
     ```
     counters = [0]
     ```
   - Create an `array` with two elements:
     - The first is the root node
     - The second is a separator string `'s'`
     ```
     array = [root, 's']
     ```

2. **Main Loop**
   - While the array has more than one element:
     - Remove the first element from the array
     - If the removed element is a node:
       1. Push its children to the end of the array
       2. Increment the last element of the `counters` array by 1
     - Else (if the removed element is the separator):
       1. Push the separator to the end of the array
       2. Add a new zero entry to the `counters` array

3. **Return**
   - Return the `counters` array, which represents the width (number of nodes) at each level of the tree.

---

## Step-by-Step Example

Suppose your tree is:

```
      A
     / \
    B   C
   /   / \
  D   E   F
```

The process would look like:

```
Start: array = [A, 's'], counters = [0]

Remove A: add B, C, counters = [1]
array = ['s', B, C]

Remove 's': add 's' to end, counters = [1, 0]
array = [B, C, 's']

Remove B: add D, counters = [1, 1]
array = [C, 's', D]

Remove C: add E, F, counters = [1, 2]
array = ['s', D, E, F]

Remove 's': add 's' to end, counters = [1, 2, 0]
array = [D, E, F, 's']

Remove D: (no children), counters = [1, 2, 1]
array = [E, F, 's']

Remove E: (no children), counters = [1, 2, 2]
array = [F, 's']

Remove F: (no children), counters = [1, 2, 3]
array = ['s']

Done (array.length == 1), return counters = [1, 2, 3]
```

---

## ASCII Diagram of the Process

```
+-------+-----+
| root  | 's' |
+-------+-----+

[Node] --(remove)--> [ ... ]
[ ... ] --(add children)--> [ ... ]
counters: [ ... ] --(increment)--> [ ... ]

['s', ...] --(remove 's')--> [ ... ]
[ ... ] --(add 's' to end)--> [ ... ]
counters: [ ... ] --(add 0)--> [ ... ]
```

---

## Key Points

- The `counters` array tracks the number of nodes at each level.
- The separator `'s'` marks the end of a level.
- Each time a node is processed, its children are added and the current level’s counter is incremented.
- When the separator is processed, a new level begins.

---

## Files

- `tree.js` — Contains the main logic for the tree width algorithm.
- `index.js` — Entry point for running the algorithm.
- `package.json` — Project metadata and dependencies.

---

## License

This project is provided for educational purposes.
