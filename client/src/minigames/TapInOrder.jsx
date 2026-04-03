import React, { useState, useRef } from 'react';

export default function TapInOrder({ data, onComplete }) {
  const { positions, totalNumbers } = data;
  const [nextNumber, setNextNumber] = useState(1);
  const [tapped, setTapped] = useState(new Set());
  const [wrongId, setWrongId] = useState(null);
  const completedRef = useRef(false);

  const handleTap = (num) => {
    if (completedRef.current || tapped.has(num)) return;

    if (num === nextNumber) {
      const newTapped = new Set(tapped);
      newTapped.add(num);
      setTapped(newTapped);

      if (num === totalNumbers) {
        completedRef.current = true;
        onComplete({ success: true });
      } else {
        setNextNumber(num + 1);
      }
    } else {
      setWrongId(num);
      setTimeout(() => setWrongId(null), 300);
    }
  };

  const progress = Math.round(((nextNumber - 1) / totalNumbers) * 100);

  return (
    <div className="minigame tap-in-order">
      <div className="tap-info">
        <span className="phase-label">Prossimo: {nextNumber}</span>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="tap-area">
        {positions.map((p) => (
          <button
            key={p.number}
            className={`tap-number ${tapped.has(p.number) ? 'done' : ''} ${wrongId === p.number ? 'wrong' : ''}`}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            onPointerDown={() => handleTap(p.number)}
          >
            {p.number}
          </button>
        ))}
      </div>
    </div>
  );
}
