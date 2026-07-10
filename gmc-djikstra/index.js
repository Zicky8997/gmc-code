class MinPriorityQueue {
  constructor() {
    this.heap = [];
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  push(value, priority) {
    const node = { value, priority };
    this.heap.push(node);
    this.bubbleUp(this.heap.length - 1);
  }

  pop() {
    if (this.isEmpty()) {
      return null;
    }

    const min = this.heap[0];
    const end = this.heap.pop();

    if (!this.isEmpty()) {
      this.heap[0] = end;
      this.bubbleDown(0);
    }

    return min;
  }

  bubbleUp(index) {
    let currentIndex = index;

    while (currentIndex > 0) {
      const parentIndex = Math.floor((currentIndex - 1) / 2);
      if (this.heap[parentIndex].priority <= this.heap[currentIndex].priority) {
        break;
      }

      [this.heap[parentIndex], this.heap[currentIndex]] = [
        this.heap[currentIndex],
        this.heap[parentIndex],
      ];

      currentIndex = parentIndex;
    }
  }

  bubbleDown(index) {
    let currentIndex = index;
    const length = this.heap.length;

    while (true) {
      const leftChild = currentIndex * 2 + 1;
      const rightChild = currentIndex * 2 + 2;
      let smallest = currentIndex;

      if (
        leftChild < length &&
        this.heap[leftChild].priority < this.heap[smallest].priority
      ) {
        smallest = leftChild;
      }

      if (
        rightChild < length &&
        this.heap[rightChild].priority < this.heap[smallest].priority
      ) {
        smallest = rightChild;
      }

      if (smallest === currentIndex) {
        break;
      }

      [this.heap[currentIndex], this.heap[smallest]] = [
        this.heap[smallest],
        this.heap[currentIndex],
      ];

      currentIndex = smallest;
    }
  }
}

function collectVertices(graph) {
  const vertices = new Set(Object.keys(graph));

  for (const neighbors of Object.values(graph)) {
    for (const neighbor of Object.keys(neighbors)) {
      vertices.add(neighbor);
    }
  }

  return Array.from(vertices);
}

function validateGraph(graph) {
  if (!graph || typeof graph !== "object" || Array.isArray(graph)) {
    throw new TypeError("graph must be an object where each key is a vertex.");
  }

  for (const [vertex, neighbors] of Object.entries(graph)) {
    if (!neighbors || typeof neighbors !== "object" || Array.isArray(neighbors)) {
      throw new TypeError(
        `graph[\"${vertex}\"] must be an object of neighbor -> weight.`
      );
    }

    for (const [neighbor, weight] of Object.entries(neighbors)) {
      if (typeof neighbor !== "string") {
        throw new TypeError("Each neighbor key must be a string vertex name.");
      }

      if (typeof weight !== "number" || Number.isNaN(weight)) {
        throw new TypeError(`Edge weight ${vertex} -> ${neighbor} must be a number.`);
      }

      if (weight < 0) {
        throw new RangeError(
          `Dijkstra does not support negative weights (${vertex} -> ${neighbor}).`
        );
      }
    }
  }
}

function dijkstra(graph, start) {
  validateGraph(graph);

  if (typeof start !== "string" || start.length === 0) {
    throw new TypeError("start must be a non-empty string.");
  }

  const vertices = collectVertices(graph);

  if (!vertices.includes(start)) {
    throw new Error(`Start vertex \"${start}\" does not exist in the graph.`);
  }

  const distances = {};
  for (const vertex of vertices) {
    distances[vertex] = Infinity;
  }
  distances[start] = 0;

  const queue = new MinPriorityQueue();
  queue.push(start, 0);

  while (!queue.isEmpty()) {
    const current = queue.pop();
    const currentVertex = current.value;
    const currentDistance = current.priority;

    // Skip stale queue entries whose distance is no longer optimal.
    if (currentDistance > distances[currentVertex]) {
      continue;
    }

    const neighbors = graph[currentVertex] || {};

    for (const [neighbor, weight] of Object.entries(neighbors)) {
      const candidateDistance = currentDistance + weight;

      if (candidateDistance < distances[neighbor]) {
        distances[neighbor] = candidateDistance;
        queue.push(neighbor, candidateDistance);
      }
    }
  }

  return distances;
}

if (require.main === module) {
  const graph = {
    A: { B: 4, C: 2 },
    B: { A: 4, C: 5, D: 10 },
    C: { A: 2, B: 5, D: 3 },
    D: { B: 10, C: 3 },
  };

  console.log("Shortest distances from A:");
  console.log(dijkstra(graph, "A"));
}

module.exports = {
  dijkstra,
};
