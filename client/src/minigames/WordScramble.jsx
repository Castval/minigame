import React, { useState, useRef, useCallback } from 'react';

export default function WordScramble({ data, onComplete }) {
  const { words, totalWords } = data;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState([]);
  const [availableLetters, setAvailableLetters] = useState(() =>
    words[0].scrambled.split('').map((l, i) => ({ letter: l, id: i, used: false }))
  );
  const [error, setError] = useState(false);
  const completedRef = useRef(false);

  const currentWord = words[currentIndex];

  const handleLetterTap = useCallback((letterObj) => {
    if (completedRef.current || letterObj.used || error) return;

    const newSelected = [...selected, letterObj];
    const newAvailable = availableLetters.map(l =>
      l.id === letterObj.id ? { ...l, used: true } : l
    );

    setSelected(newSelected);
    setAvailableLetters(newAvailable);

    // Check if word is complete
    if (newSelected.length === currentWord.word.length) {
      const attempt = newSelected.map(l => l.letter).join('');

      if (attempt === currentWord.word) {
        // Correct!
        const nextIndex = currentIndex + 1;
        if (nextIndex >= totalWords) {
          completedRef.current = true;
          onComplete({ success: true });
        } else {
          // Next word
          setCurrentIndex(nextIndex);
          setSelected([]);
          setAvailableLetters(
            words[nextIndex].scrambled.split('').map((l, i) => ({ letter: l, id: i, used: false }))
          );
        }
      } else {
        // Wrong - reset
        setError(true);
        setTimeout(() => {
          setSelected([]);
          setAvailableLetters(
            currentWord.scrambled.split('').map((l, i) => ({ letter: l, id: i, used: false }))
          );
          setError(false);
        }, 500);
      }
    }
  }, [selected, availableLetters, currentWord, currentIndex, totalWords, words, error, onComplete]);

  const handleUndo = () => {
    if (selected.length === 0 || error) return;
    const last = selected[selected.length - 1];
    setSelected(selected.slice(0, -1));
    setAvailableLetters(availableLetters.map(l =>
      l.id === last.id ? { ...l, used: false } : l
    ));
  };

  const progress = Math.round((currentIndex / totalWords) * 100);

  return (
    <div className="minigame word-scramble">
      <div className="scramble-info">
        <span className="phase-label">Parola {currentIndex + 1}/{totalWords}</span>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className={`scramble-answer ${error ? 'shake' : ''}`}>
        {Array.from({ length: currentWord.word.length }, (_, i) => (
          <div key={i} className={`answer-slot ${selected[i] ? 'filled' : ''}`}>
            {selected[i]?.letter || ''}
          </div>
        ))}
      </div>

      <div className="scramble-letters">
        {availableLetters.map((letterObj) => (
          <button
            key={letterObj.id}
            className={`letter-btn ${letterObj.used ? 'used' : ''}`}
            onPointerDown={() => handleLetterTap(letterObj)}
            disabled={letterObj.used}
          >
            {letterObj.letter}
          </button>
        ))}
      </div>

      <button
        className="btn btn-ghost"
        onPointerDown={handleUndo}
        disabled={selected.length === 0}
        style={{ alignSelf: 'center', padding: '10px 24px', fontSize: '0.9rem' }}
      >
        Cancella
      </button>
    </div>
  );
}
