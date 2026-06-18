const { kruskalMST } = require('./index');

const vertices = ['PC1', 'PC2', 'PC3', 'PC4', 'PC5'];
const edges = [
  { from: 'PC1', to: 'PC2', weight: 4 },
  { from: 'PC1', to: 'PC3', weight: 2 },
  { from: 'PC2', to: 'PC3', weight: 1 },
  { from: 'PC2', to: 'PC4', weight: 5 },
  { from: 'PC3', to: 'PC4', weight: 8 },
  { from: 'PC3', to: 'PC5', weight: 10 },
  { from: 'PC4', to: 'PC5', weight: 2 },
];

const result = kruskalMST(vertices, edges);

console.log('=== Demo Kruskal MST ===');
console.log('Connexions selectionnees:');
result.edges.forEach((edge, index) => {
  console.log(`${index + 1}. ${edge.from} -- ${edge.to} (cout: ${edge.weight})`);
});
console.log(`Cout total: ${result.totalCost}`);
console.log(`Graphe connecte: ${result.isConnected ? 'oui' : 'non'}`);
