// Word Scramble - Unscramble letters to find the word
// Player sees jumbled letters and must type/tap the correct word.
// 5 words in a row to complete.

const WORD_LISTS = [
  ['CASA', 'SOLE', 'LUNA', 'MARE', 'LAGO', 'NEVE', 'ONDA', 'VINO', 'PANE', 'LUCE',
   'ROSA', 'GELO', 'ARIA', 'ORSO', 'RANA', 'MELA', 'PERA', 'NODO', 'SALE', 'FUMO'],
  ['LIBRO', 'NOTTE', 'TERRA', 'MONDO', 'FIORE', 'VERDE', 'DOLCE', 'TEMPO', 'FUOCO',
   'PIZZA', 'PONTE', 'PORTA', 'TRENO', 'CAMPO', 'BOSCO', 'SOGNO', 'CIELO', 'PIUMA',
   'GUSTO', 'DANZA'],
  ['STELLA', 'GIORNO', 'VALORE', 'DIVANO', 'PAROLA', 'GELATO', 'BIANCO', 'PIATTO',
   'MUSICA', 'NATURA', 'FARINA', 'SAPONE', 'COLORE', 'TAVOLO', 'SPIARE', 'AZIONE',
   'TESORO', 'PAGINA', 'CINEMA', 'MOTORE']
];

const WORDS_PER_ROUND = 5;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function scramble(word) {
  let scrambled;
  do {
    scrambled = shuffle(word.split('')).join('');
  } while (scrambled === word);
  return scrambled;
}

function generate() {
  // Pick a random difficulty list
  const list = WORD_LISTS[Math.floor(Math.random() * WORD_LISTS.length)];
  const selected = shuffle(list).slice(0, WORDS_PER_ROUND);

  const words = selected.map(word => ({
    word,
    scrambled: scramble(word)
  }));

  return {
    words,
    totalWords: WORDS_PER_ROUND
  };
}

module.exports = { generate };
