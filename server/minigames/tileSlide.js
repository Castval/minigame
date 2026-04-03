// Tile Slide - Classic 15-puzzle (3x3 version for speed)
// Numbered tiles must be ordered by sliding them into the empty space.

const GRID_SIZE = 3;
const TOTAL = GRID_SIZE * GRID_SIZE;

function generate() {
  // Solution: [1, 2, 3, 4, 5, 6, 7, 8, 0] where 0 = empty
  const solution = [];
  for (let i = 1; i < TOTAL; i++) solution.push(i);
  solution.push(0);

  // Generate a solvable scramble by making random valid moves
  let tiles = [...solution];
  let emptyIdx = TOTAL - 1;

  const getNeighbors = (idx) => {
    const neighbors = [];
    const row = Math.floor(idx / GRID_SIZE);
    const col = idx % GRID_SIZE;
    if (row > 0) neighbors.push(idx - GRID_SIZE);
    if (row < GRID_SIZE - 1) neighbors.push(idx + GRID_SIZE);
    if (col > 0) neighbors.push(idx - 1);
    if (col < GRID_SIZE - 1) neighbors.push(idx + 1);
    return neighbors;
  };

  // Make 80 random moves to scramble
  for (let i = 0; i < 80; i++) {
    const neighbors = getNeighbors(emptyIdx);
    const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
    [tiles[emptyIdx], tiles[pick]] = [tiles[pick], tiles[emptyIdx]];
    emptyIdx = pick;
  }

  // Ensure it's not already solved
  if (tiles.every((t, i) => t === solution[i])) {
    // Swap two non-empty adjacent tiles
    [tiles[0], tiles[1]] = [tiles[1], tiles[0]];
  }

  return {
    tiles,
    gridSize: GRID_SIZE,
    solution
  };
}

module.exports = { generate };
