// Flash Memory - Memorize a grid pattern and reproduce it
// A grid with some cells highlighted is shown for a few seconds,
// then the player must tap the correct cells from memory.

const GRID_SIZE = 5;
const CELLS_TO_FILL = 8;

function generate() {
  const filled = new Set();
  const total = GRID_SIZE * GRID_SIZE;

  while (filled.size < CELLS_TO_FILL) {
    filled.add(Math.floor(Math.random() * total));
  }

  return {
    gridSize: GRID_SIZE,
    filled: Array.from(filled),
    cellCount: CELLS_TO_FILL
  };
}

module.exports = { generate };
