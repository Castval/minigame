// Where's Waldo - Find the target among distractors
// Server generates a grid of similar-looking emojis with one target hidden in it.

const THEMES = [
  { target: '🐱', distractors: ['🐶', '🐰', '🐹', '🐻', '🐼', '🐨', '🐸'] },
  { target: '🍎', distractors: ['🍊', '🍋', '🍐', '🍑', '🍒', '🍓', '🫐'] },
  { target: '⭐', distractors: ['💫', '✨', '🌟', '💥', '🔥', '❄️', '🌙'] },
  { target: '🎸', distractors: ['🎹', '🥁', '🎺', '🎷', '🪗', '🎻', '🪘'] },
  { target: '🚗', distractors: ['🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑'] },
  { target: '🦋', distractors: ['🐛', '🐝', '🐞', '🦗', '🪲', '🐜', '🕷️'] },
  { target: '🌹', distractors: ['🌷', '🌻', '🌸', '💐', '🌺', '🪻', '🌼'] },
  { target: '🎩', distractors: ['👒', '🧢', '⛑️', '🪖', '👑', '🎓', '🪮'] },
];

const GRID_SIZE = 7;
const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;

function generate() {
  const theme = THEMES[Math.floor(Math.random() * THEMES.length)];
  const targetIndex = Math.floor(Math.random() * TOTAL_CELLS);

  const grid = [];
  for (let i = 0; i < TOTAL_CELLS; i++) {
    if (i === targetIndex) {
      grid.push(theme.target);
    } else {
      grid.push(theme.distractors[Math.floor(Math.random() * theme.distractors.length)]);
    }
  }

  return {
    grid,
    gridSize: GRID_SIZE,
    target: theme.target,
    targetIndex
  };
}

module.exports = { generate };
