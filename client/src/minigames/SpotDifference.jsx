import React, { useState, useRef } from 'react';

export default function SpotDifference({ data, onComplete }) {
  const { gridSize, baseGrid, modifiedGrid, diffIndices, numDifferences } = data;
  const [found, setFound] = useState(new Set());
  const [wrongCell, setWrongCell] = useState(null);
  const [cooldown, setCooldown] = useState(false);
  const completedRef = useRef(false);
  const diffSet = useRef(new Set(diffIndices));

  const handleTap = (index, isModified) => {
    if (completedRef.current || cooldown) return;
    if (found.has(index)) return;

    if (diffSet.current.has(index)) {
      const newFound = new Set(found);
      newFound.add(index);
      setFound(newFound);

      if (newFound.size === numDifferences) {
        completedRef.current = true;
        onComplete({ success: true });
      }
    } else {
      setWrongCell({ index, grid: isModified ? 'mod' : 'base' });
      setCooldown(true);
      setTimeout(() => {
        setWrongCell(null);
        setCooldown(false);
      }, 400);
    }
  };

  const progress = Math.round((found.size / numDifferences) * 100);

  const renderGrid = (grid, isModified) => (
    <div
      className="spot-grid"
      style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
    >
      {grid.map((emoji, i) => {
        const isFound = found.has(i) && diffSet.current.has(i);
        const isWrong = wrongCell && wrongCell.index === i &&
          (isModified ? wrongCell.grid === 'mod' : wrongCell.grid === 'base');

        return (
          <button
            key={i}
            className={`spot-cell ${isFound ? 'found' : ''} ${isWrong ? 'wrong' : ''}`}
            onPointerDown={() => handleTap(i, isModified)}
          >
            {emoji}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="minigame spot-difference">
      <div className="spot-info">
        <span className="phase-label">Trova le {numDifferences} differenze ({found.size}/{numDifferences})</span>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="spot-grids">
        {renderGrid(baseGrid, false)}
        <div className="spot-divider" />
        {renderGrid(modifiedGrid, true)}
      </div>
    </div>
  );
}
