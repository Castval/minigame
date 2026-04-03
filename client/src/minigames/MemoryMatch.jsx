import React, { useState, useRef } from 'react';

export default function MemoryMatch({ data, onComplete }) {
  const { cards, gridSize, totalPairs } = data;
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState(new Set());
  const [locked, setLocked] = useState(false);
  const completedRef = useRef(false);

  const handleTap = (index) => {
    if (completedRef.current || locked) return;
    if (flipped.includes(index) || matched.has(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setLocked(true);
      const [a, b] = newFlipped;

      if (cards[a] === cards[b]) {
        // Match found
        const newMatched = new Set(matched);
        newMatched.add(a);
        newMatched.add(b);
        setMatched(newMatched);
        setFlipped([]);
        setLocked(false);

        if (newMatched.size === cards.length) {
          completedRef.current = true;
          onComplete({ success: true });
        }
      } else {
        // No match, flip back
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 600);
      }
    }
  };

  const pairsFound = matched.size / 2;
  const progress = Math.round((pairsFound / totalPairs) * 100);

  return (
    <div className="minigame memory-match">
      <div className="memory-info">
        <span className="phase-label">Coppie: {pairsFound}/{totalPairs}</span>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div
        className="memory-grid"
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
      >
        {cards.map((emoji, i) => {
          const isFlipped = flipped.includes(i);
          const isMatched = matched.has(i);
          const showFace = isFlipped || isMatched;

          return (
            <button
              key={i}
              className={`memory-card ${showFace ? 'face-up' : ''} ${isMatched ? 'matched' : ''}`}
              onPointerDown={() => handleTap(i)}
            >
              {showFace ? emoji : '?'}
            </button>
          );
        })}
      </div>
    </div>
  );
}
