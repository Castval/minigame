import React, { useState, useRef } from 'react';

export default function TileSlide({ data, onComplete }) {
  const { tiles: initialTiles, gridSize, solution } = data;
  const [tiles, setTiles] = useState(initialTiles);
  const completedRef = useRef(false);

  const emptyIdx = tiles.indexOf(0);

  const getNeighbors = (idx) => {
    const neighbors = [];
    const row = Math.floor(idx / gridSize);
    const col = idx % gridSize;
    if (row > 0) neighbors.push(idx - gridSize);
    if (row < gridSize - 1) neighbors.push(idx + gridSize);
    if (col > 0) neighbors.push(idx - 1);
    if (col < gridSize - 1) neighbors.push(idx + 1);
    return neighbors;
  };

  const handleTap = (index) => {
    if (completedRef.current) return;
    if (!getNeighbors(emptyIdx).includes(index)) return;

    const newTiles = [...tiles];
    [newTiles[emptyIdx], newTiles[index]] = [newTiles[index], newTiles[emptyIdx]];
    setTiles(newTiles);

    if (newTiles.every((t, i) => t === solution[i])) {
      completedRef.current = true;
      onComplete({ success: true });
    }
  };

  const correctCount = tiles.filter((t, i) => t === solution[i] && t !== 0).length;
  const total = gridSize * gridSize - 1;
  const progress = Math.round((correctCount / total) * 100);

  return (
    <div className="minigame tile-slide">
      <div className="tile-info">
        <span className="phase-label">Ordina i numeri</span>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="tile-grid" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
        {tiles.map((num, i) => (
          <button
            key={i}
            className={`tile-cell ${num === 0 ? 'empty' : ''} ${num !== 0 && tiles[i] === solution[i] ? 'correct' : ''}`}
            onPointerDown={() => handleTap(i)}
            disabled={num === 0}
          >
            {num !== 0 ? num : ''}
          </button>
        ))}
      </div>
    </div>
  );
}
