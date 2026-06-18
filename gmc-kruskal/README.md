# Kruskal MST in JavaScript

This small Node.js app computes a Minimum Spanning Tree with Kruskal's algorithm.

## Features

- Models computers as vertices and cable links as weighted edges.
- Uses a Disjoint Set (Union-Find) to avoid cycles.
- Prints the selected edges and the total network cost.
- Supports a demo graph or manual input.

## Run

```bash
npm start
```

## Manual input format

- Vertices: `A,B,C,D`
- Edge: `A,B,7`

Press Enter on an empty edge line to finish entering connections.
