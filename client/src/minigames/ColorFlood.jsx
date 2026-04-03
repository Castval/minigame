import React, { useState, useRef, useCallback } from 'react';

export default function ColorFlood({ data, onComplete }) {
  const { grid: initialGrid, gridSize, colors } = data;
  const [grid, setGrid] = useState(() => initialGrid.map(row => [...row]));
  const [moves, setMoves] = useState(0);
  const completedRef = useRef(false);

  const flood = useCallback((newGrid, targetColor, replaceColor, x, y) => {
    if (x < 0 || x >= gridSize || y < 0 || y >= gridSize) return;
    if (newGrid[y][x] !== targetColor) return;

    newGrid[y][x] = replaceColor;
    flood(newGrid, targetColor, replaceColor, x + 1, y);
    flood(newGrid, targetColor, replaceColor, x - 1, y);
    flood(newGrid, targetColor, replaceColor, x, y + 1);
    flood(newGrid, targetColor, replaceColor, x, y - 1);
  }, [gridSize]);

  const getFloodedCells = useCallback((g) => {
    const visited = Array.from({ length: gridSize }, () => Array(gridSize).fill(false));
    const color = g[0][0];
    const stack = [{ x: 0, y: 0 }];
    let count = 0;

    while (stack.length > 0) {
      const { x, y } = stack.pop();
      if (x < 0 || x >= gridSize || y < 0 || y >= gridSize) continue;
      if (visited[y][x] || g[y][x] !== color) continue;
      visited[y][x] = true;
      count++;
      stack.push({ x: x + 1, y }, { x: x - 1, y }, { x, y: y + 1 }, { x, y: y - 1 });
    }

    return { count, visited };
  }, [gridSize]);

  const handlePickColor = (colorIndex) => {
    if (completedRef.current) return;
    if (colorIndex === grid[0][0]) return; // Same color, no-op

    const newGrid = grid.map(row => [...row]);
    const currentColor = newGrid[0][0];

    // First, find all cells connected to top-left with current color
    const { visited } = getFloodedCells(newGrid);

    // Change all flooded cells to the new color
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        if (visited[y][x]) {
          newGrid[y][x] = colorIndex;
        }
      }
    }

    setGrid(newGrid);
    setMoves(m => m + 1);

    // Check if entire board is one color
    const { count } = getFloodedCells(newGrid);
    if (count === gridSize * gridSize) {
      completedRef.current = true;
      onComplete({ success: true });
    }
  };

  const { visited: currentFlooded } = getFloodedCells(grid);
  const filledCount = currentFlooded.flat().filter(Boolean).length;
  const progress = Math.round((filledCount / (gridSize * gridSize)) * 100);

  return (
    <div className="minigame color-flood">
      <div className="flood-info">
        <span className="flood-moves">Mosse: {moves}</span>
        <span className="flood-progress">{filledCount}/{gridSize * gridSize}</span>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div
        className="flood-grid"
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
      >
        {grid.map((row, y) =>
          row.map((colorIdx, x) => (
            <div
              key={`${x}-${y}`}
              className={`flood-cell ${currentFlooded[y][x] ? 'flooded' : ''}`}
              style={{ backgroundColor: colors[colorIdx] }}
            />
          ))
        )}
      </div>

      <div className="flood-palette">
        {colors.map((color, i) => (
          <button
            key={i}
            className={`flood-color-btn ${i === grid[0][0] ? 'active' : ''}`}
            style={{ backgroundColor: color }}
            onPointerDown={() => handlePickColor(i)}
          />
        ))}
      </div>
    </div>
  );
}
