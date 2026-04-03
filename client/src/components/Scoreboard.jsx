import React from 'react';

export default function Scoreboard({ scores, playerId, round }) {
  const me = scores.find(s => s.id === playerId);
  const opponent = scores.find(s => s.id !== playerId);

  return (
    <div className="scoreboard">
      <div className="score-player">
        <span className="score-name">Tu</span>
        <span className="score-value">{me?.score || 0}</span>
      </div>
      <div className="score-round">Round {round}</div>
      <div className="score-player">
        <span className="score-name">{opponent?.name || '...'}</span>
        <span className="score-value">{opponent?.score || 0}</span>
      </div>
    </div>
  );
}
