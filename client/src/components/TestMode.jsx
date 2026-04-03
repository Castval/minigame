import React from 'react';

const MINIGAMES = [
  { type: 'sequence-repeat', name: 'Simon Says' },
  { type: 'wheres-waldo', name: 'Trova l\'intruso' },
  { type: 'color-flood', name: 'Color Flood' },
  { type: 'flash-memory', name: 'Flash Memory' },
  { type: 'spot-difference', name: 'Trova le Differenze' },
  { type: 'memory-match', name: 'Memory' },
  { type: 'word-scramble', name: 'Anagramma' },
  { type: 'color-match', name: 'Stroop Test' },
  { type: 'tile-slide', name: 'Tile Slide' },
  { type: 'tap-in-order', name: 'Tap in Order' }
];

export default function TestMode({ onStart, onExit }) {
  return (
    <div className="screen test-mode">
      <h2 className="title">Modalita' Test</h2>
      <p className="subtitle">Scegli un minigame da provare</p>

      <div className="btn-group">
        {MINIGAMES.map((mg) => (
          <button
            key={mg.type}
            className="btn btn-secondary"
            onClick={() => onStart(mg.type)}
          >
            {mg.name}
          </button>
        ))}
      </div>

      <button className="btn btn-ghost" onClick={onExit}>
        Torna alla lobby
      </button>
    </div>
  );
}
