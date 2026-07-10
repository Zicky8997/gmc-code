# Dijkstra in JavaScript

This Node.js module implements Dijkstra's algorithm to compute shortest distances from a start vertex in a weighted graph.

## Graph format

```js
const graph = {
  A: { B: 4, C: 2 },
  B: { A: 4, C: 5, D: 10 },
  C: { A: 2, B: 5, D: 3 },
  D: { B: 10, C: 3 },
};
```

## Usage

```js
const { dijkstra } = require("./index");

const distances = dijkstra(graph, "A");
console.log(distances);
// { A: 0, B: 4, C: 2, D: 5 }
```

## Run demo

```bash
node demo.js
```
