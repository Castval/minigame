// Simon Says - Sequence Repeat
// Server generates a sequence of colors. Players must repeat it.
// Each round the sequence gets longer. First to fail loses, first to complete all wins.

const COLORS = ['red', 'blue', 'green', 'yellow'];
const SEQUENCE_LENGTH = 6;

function generate() {
  const sequence = [];
  for (let i = 0; i < SEQUENCE_LENGTH; i++) {
    sequence.push(COLORS[Math.floor(Math.random() * COLORS.length)]);
  }
  return { sequence, colors: COLORS };
}

module.exports = { generate };
