import React, { useState, useRef } from 'react';

export default function ColorMatch({ data, onComplete }) {
  const { rounds, colors, totalRounds } = data;
  const [currentRound, setCurrentRound] = useState(0);
  const [error, setError] = useState(false);
  const completedRef = useRef(false);

  const round = rounds[currentRound];
  const progress = Math.round((currentRound / totalRounds) * 100);

  const handleTap = (colorIndex) => {
    if (completedRef.current || error) return;

    if (colorIndex === round.correctIndex) {
      const next = currentRound + 1;
      if (next >= totalRounds) {
        completedRef.current = true;
        onComplete({ success: true });
      } else {
        setCurrentRound(next);
      }
    } else {
      setError(true);
      setTimeout(() => setError(false), 400);
    }
  };

  return (
    <div className="minigame color-match">
      <div className="color-match-info">
        <span className="phase-label">{currentRound + 1}/{totalRounds} — Tocca il colore dell'inchiostro!</span>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className={`color-match-word ${error ? 'shake' : ''}`} style={{ color: round.inkColor }}>
        {round.word}
      </div>

      <div className="color-match-buttons">
        {colors.map((c, i) => (
          <button
            key={i}
            className="color-match-btn"
            style={{ backgroundColor: c.hex }}
            onPointerDown={() => handleTap(i)}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}
