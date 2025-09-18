
// utils/embeddings.js
const { pipeline } = require('@xenova/transformers');

let embedder;

// Load model once (all-MiniLM-L6-v2 is free, 384-dim embeddings, ~80MB)
async function loadModel() {
  if (!embedder) {
    embedder = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
  }
  return embedder;
}

async function embedText(text) {
  if (!text || !text.trim()) return [];
  const model = await loadModel();

  // Returns tensor [1, seq_len, hidden_dim] → we average pool
  const output = await model(text, { pooling: 'mean', normalize: true });
  return Array.from(output.data); // Float32Array → Array for Mongo
}

function cosineSim(a, b) {
  if (!a?.length || !b?.length || a.length !== b.length) return 0;
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb) || 1);
}

module.exports = { embedText, cosineSim };
