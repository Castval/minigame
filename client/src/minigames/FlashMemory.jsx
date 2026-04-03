import React, { useState, useEffect, useRef } from 'react';

const SHOW_DURATION = 3000;

export default function FlashMemory({ data, onComplete }) {
  const { gridSize, filled, cellCount } = data;
  const [phase, setPhase] = useState('showing'); // showing, input
  const [selected, setSelected] = useState(new Set());
  const [wrongCells, setWrongCells] = useState(new Set());
  const completedRef = useRef(false);
  const filledSet = useRef(new Set(filled));

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase('input');
    }, SHOW_DURATION);
    return () => clearTimeout(timer);
  }, []);

  const handleTap = (index) => {
    if (phase !== 'input' || completedRef.current) return;
    if (selected.has(index) || wrongCells.has(index)) return;

    if (filledSet.current.has(index)) {
      const newSelected = new Set(selected);
      newSelected.add(index);
      setSelected(newSelected);

      if (newSelected.size === cellCount) {
        completedRef.current = true;
        onComplete({ success: true });
      }
    } else {
      const newWrong = new Set(wrongCells);
      newWrong.add(index);
      setWrongCells(newWrong);
      setTimeout(() => {
        setWrongCells(prev => {
          const next = new Set(prev);
          next.delete(index);
          return next;
        });
      }, 400);
    }
  };

  const total = gridSize * gridSize;
  const progress = Math.round((selected.size / cellCount) * 100);

  return (
    <div className="minigame flash-memory">
      <div className="flash-info">
        {phase === 'showing' ? (
          <span className="phase-label">Memorizza le celle!</span>
        ) : (
          <span className="phase-label">Riproduci! ({selected.size}/{cellCount})</span>
        )}
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div
        className="flash-grid"
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
      >
        {Array.from({ length: total }, (_, i) => {
          const isFilled = filledSet.current.has(i);
          const isSelected = selected.has(i);
          const isWrong = wrongCells.has(i);
          const showFilled = phase === 'showing' && isFilled;

          let cellClass = 'flash-cell';
          if (showFilled) cellClass += ' shown';
          if (isSelected) cellClass += ' correct';
          if (isWrong) cellClass += ' wrong';

          return (
            <button
              key={i}
              className={cellClass}
              onPointerDown={() => handleTap(i)}
              disabled={phase === 'showing'}
            />
          );
        })}
      </div>
    </div>
  );
}
