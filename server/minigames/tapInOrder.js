// Tap in Order - Numbers scattered on screen, tap them in ascending order
// Server generates random positions for numbers 1-15.

const TOTAL_NUMBERS = 15;

function generate() {
  const positions = [];
  const placed = [];

  for (let i = 1; i <= TOTAL_NUMBERS; i++) {
    let x, y, valid;
    let attempts = 0;
    do {
      x = Math.random() * 80 + 10; // 10% to 90% of screen width
      y = Math.random() * 80 + 10;
      valid = placed.every(p => {
        const dx = p.x - x;
        const dy = p.y - y;
        return Math.sqrt(dx * dx + dy * dy) > 12; // minimum distance
      });
      attempts++;
    } while (!valid && attempts < 50);

    placed.push({ x, y });
    positions.push({ number: i, x, y });
  }

  return {
    positions,
    totalNumbers: TOTAL_NUMBERS
  };
}

module.exports = { generate };
