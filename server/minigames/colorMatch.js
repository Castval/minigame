// Color Match (Stroop Test) - The word says one color, but is displayed in another.
// Player must tap the button matching the INK COLOR, not the word.
// 10 rounds per game.

const COLORS = [
  { name: 'ROSSO', hex: '#FF4444' },
  { name: 'BLU', hex: '#4488FF' },
  { name: 'VERDE', hex: '#44CC44' },
  { name: 'GIALLO', hex: '#FFCC00' },
  { name: 'ROSA', hex: '#FF88DD' }
];

const ROUNDS = 10;

function generate() {
  const rounds = [];

  for (let i = 0; i < ROUNDS; i++) {
    // Pick word and ink color, ensuring they differ
    let wordIdx, inkIdx;
    wordIdx = Math.floor(Math.random() * COLORS.length);
    do {
      inkIdx = Math.floor(Math.random() * COLORS.length);
    } while (inkIdx === wordIdx);

    rounds.push({
      word: COLORS[wordIdx].name,
      inkColor: COLORS[inkIdx].hex,
      correctIndex: inkIdx
    });
  }

  return {
    rounds,
    colors: COLORS.map(c => ({ name: c.name, hex: c.hex })),
    totalRounds: ROUNDS
  };
}

module.exports = { generate };
