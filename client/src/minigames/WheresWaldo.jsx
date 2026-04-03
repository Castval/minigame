import React, { useState, useRef } from 'react';

export default function WheresWaldo({ data, onComplete }) {
  const { grid, gridSize, target, targetIndex } = data;
  const [wrongTap, setWrongTap] = useState(null);
  const [cooldown, setCooldown] = useState(false);
  const completedRef = useRef(false);

  const handleTap = (index) => {
    if (completedRef.current || cooldown) return;

    if (index === targetIndex) {
      completedRef.current = true;
      onComplete({ success: true });
    } else {
      setWrongTap(index);
      setCooldown(true);
      setTimeout(() => {
        setWrongTap(null);
        setCooldown(false);
      }, 400);
    }
  };

  return (
    <div className="minigame wheres-waldo">
      <div className="waldo-target">
        <span>Trova</span>
        <span className="waldo-target-emoji">{target}</span>
      </div>

      <div
        className="waldo-grid"
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
      >
        {grid.map((emoji, i) => (
          <button
            key={i}
            className={`waldo-cell ${wrongTap === i ? 'wrong' : ''} ${completedRef.current && i === targetIndex ? 'found' : ''}`}
            onPointerDown={() => handleTap(i)}
          >
            {emoji}
          </button>
        ))}
      </div>

      {cooldown && <div className="waldo-hint">Sbagliato! Riprova...</div>}
    </div>
  );
}
