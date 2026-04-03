// Color Flood - Fill the entire grid by choosing colors to flood from the top-left corner.
// The player picks a color, and all connected cells (from top-left) of the current flood
// change to that color, absorbing adjacent cells of the matching color.
// Complete the board in as few moves as possible. First to fill the whole grid wins.

const COLORS = ['#FF4444', '#4488FF', '#44CC44', '#FFCC00', '#FF88DD', '#FF8844'];
const GRID_SIZE = 8;

function generate() {
  const grid = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    const row = [];
    for (let x = 0; x < GRID_SIZE; x++) {
      row.push(Math.floor(Math.random() * COLORS.length));
    }
    grid.push(row);
  }

  return {
    grid,
    gridSize: GRID_SIZE,
    colors: COLORS
  };
}

module.exports = { generate };
