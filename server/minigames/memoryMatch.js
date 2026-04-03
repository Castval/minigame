// Memory Match - Classic card matching game
// Grid of face-down cards, flip two at a time to find matching pairs.

const EMOJI_POOLS = [
  ['🐶', '🐱', '🐸', '🦊', '🐻', '🐼', '🐨', '🦁'],
  ['🍎', '🍊', '🍋', '🍇', '🍓', '🍒', '🥝', '🍑'],
  ['⚽', '🏀', '🎾', '🏈', '⚾', '🎱', '🏐', '🎯'],
  ['🚗', '🚀', '✈️', '🚢', '🚂', '🏍️', '🚁', '🛸'],
];

const PAIRS = 8; // 8 pairs = 16 cards = 4x4 grid
const GRID_SIZE = 4;

function generate() {
  const pool = EMOJI_POOLS[Math.floor(Math.random() * EMOJI_POOLS.length)];
  const selected = pool.slice(0, PAIRS);

  // Create pairs and shuffle
  const cards = [...selected, ...selected];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  return {
    cards,
    gridSize: GRID_SIZE,
    totalPairs: PAIRS
  };
}

module.exports = { generate };
