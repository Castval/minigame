// Spot the Difference - Two grids of emojis, find the cells that differ
// Server generates a base grid and swaps some emojis in the second copy.

const EMOJI_SETS = [
  ['🌲', '🌳', '🏠', '🌻', '☁️', '🐦', '🌈', '⛰️', '🦋', '🍄'],
  ['🐟', '🐠', '🐙', '🦀', '🐚', '🌊', '⚓', '🦈', '🐳', '🪸'],
  ['🍕', '🍔', '🌮', '🍣', '🧁', '🍩', '🥐', '🍪', '🧀', '🥗'],
  ['⚽', '🏀', '🎾', '🏈', '⚾', '🎱', '🏐', '🥊', '🎯', '🏓'],
  ['🚀', '🌍', '⭐', '🌙', '☀️', '🪐', '🛸', '🌌', '☄️', '🔭'],
];

const GRID_SIZE = 5;
const NUM_DIFFERENCES = 4;

function generate() {
  const emojiSet = EMOJI_SETS[Math.floor(Math.random() * EMOJI_SETS.length)];
  const total = GRID_SIZE * GRID_SIZE;

  // Build base grid
  const baseGrid = [];
  for (let i = 0; i < total; i++) {
    baseGrid.push(emojiSet[Math.floor(Math.random() * emojiSet.length)]);
  }

  // Pick cells to differ
  const diffIndices = new Set();
  while (diffIndices.size < NUM_DIFFERENCES) {
    diffIndices.add(Math.floor(Math.random() * total));
  }

  // Build modified grid
  const modifiedGrid = [...baseGrid];
  for (const idx of diffIndices) {
    let newEmoji;
    do {
      newEmoji = emojiSet[Math.floor(Math.random() * emojiSet.length)];
    } while (newEmoji === baseGrid[idx]);
    modifiedGrid[idx] = newEmoji;
  }

  return {
    gridSize: GRID_SIZE,
    baseGrid,
    modifiedGrid,
    diffIndices: Array.from(diffIndices),
    numDifferences: NUM_DIFFERENCES
  };
}

module.exports = { generate };
