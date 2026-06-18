const readline = require('readline');

class DisjointSet {
  constructor(values) {
    this.parent = new Map();
    this.rank = new Map();

    for (const value of values) {
      this.parent.set(value, value);
      this.rank.set(value, 0);
    }
  }

  find(value) {
    const parent = this.parent.get(value);
    if (parent !== value) {
      this.parent.set(value, this.find(parent));
    }
    return this.parent.get(value);
  }

  union(first, second) {
    const rootFirst = this.find(first);
    const rootSecond = this.find(second);

    if (rootFirst === rootSecond) {
      return false;
    }

    const rankFirst = this.rank.get(rootFirst);
    const rankSecond = this.rank.get(rootSecond);

    if (rankFirst < rankSecond) {
      this.parent.set(rootFirst, rootSecond);
    } else if (rankFirst > rankSecond) {
      this.parent.set(rootSecond, rootFirst);
    } else {
      this.parent.set(rootSecond, rootFirst);
      this.rank.set(rootFirst, rankFirst + 1);
    }

    return true;
  }
}

function kruskalMST(vertices, edges) {
  const uniqueVertices = Array.from(new Set(vertices));
  const sortedEdges = [...edges].sort((left, right) => left.weight - right.weight);
  const disjointSet = new DisjointSet(uniqueVertices);
  const selectedEdges = [];
  let totalCost = 0;

  for (const edge of sortedEdges) {
    if (!uniqueVertices.includes(edge.from) || !uniqueVertices.includes(edge.to)) {
      continue;
    }

    if (disjointSet.union(edge.from, edge.to)) {
      selectedEdges.push(edge);
      totalCost += edge.weight;
    }

    if (selectedEdges.length === uniqueVertices.length - 1) {
      break;
    }
  }

  return {
    vertices: uniqueVertices,
    edges: selectedEdges,
    totalCost,
    isConnected: selectedEdges.length === Math.max(0, uniqueVertices.length - 1),
  };
}

function printResult(result) {
  console.log('\nSelected connections:');

  if (result.edges.length === 0) {
    console.log('No valid MST could be built.');
  } else {
    result.edges.forEach((edge, index) => {
      console.log(`${index + 1}. ${edge.from} -- ${edge.to} (cost: ${edge.weight})`);
    });
  }

  console.log(`Total cost: ${result.totalCost}`);

  if (!result.isConnected) {
    console.log('Warning: the graph is not fully connected, so the result is a spanning forest rather than a single MST.');
  }
}

function parseVertices(input) {
  return input
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
}

function parseEdge(input) {
  const [from, to, weightText] = input.split(',').map((value) => value.trim());
  const weight = Number(weightText);

  if (!from || !to || Number.isNaN(weight)) {
    return null;
  }

  return { from, to, weight };
}

const demoGraph = {
  vertices: ['A', 'B', 'C', 'D', 'E'],
  edges: [
    { from: 'A', to: 'B', weight: 4 },
    { from: 'A', to: 'C', weight: 2 },
    { from: 'B', to: 'C', weight: 1 },
    { from: 'B', to: 'D', weight: 5 },
    { from: 'C', to: 'D', weight: 8 },
    { from: 'C', to: 'E', weight: 10 },
    { from: 'D', to: 'E', weight: 2 },
  ],
};

function startInteractiveMode() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const ask = (question) =>
    new Promise((resolve) => {
      rl.question(question, resolve);
    });

  (async () => {
    console.log('Kruskal MST calculator');
    console.log('1) Use demo graph');
    console.log('2) Enter your own graph');

    const choice = (await ask('Choose an option (1 or 2): ')).trim();
    let vertices = [];
    let edges = [];

    if (choice === '2') {
      const vertexInput = await ask('Enter vertices separated by commas (example: A,B,C,D): ');
      vertices = parseVertices(vertexInput);

      console.log('Enter edges in the format: from,to,weight');
      console.log('Example: A,B,7');
      console.log('Press Enter on an empty line to finish.');

      while (true) {
        const edgeInput = await ask('Edge: ');
        if (!edgeInput.trim()) {
          break;
        }

        const edge = parseEdge(edgeInput);
        if (!edge) {
          console.log('Invalid edge. Use the format from,to,weight');
          continue;
        }

        edges.push(edge);
      }
    } else {
      vertices = demoGraph.vertices;
      edges = demoGraph.edges;
    }

    const result = kruskalMST(vertices, edges);
    printResult(result);
    rl.close();
  })().catch((error) => {
    console.error('Unexpected error:', error.message);
    rl.close();
  });
}

if (require.main === module) {
  startInteractiveMode();
}

module.exports = {
  DisjointSet,
  kruskalMST,
  parseVertices,
  parseEdge,
};
