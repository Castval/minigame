import React from 'react';

export default function GameOver({ winner, scores, playerId, onPlayAgain }) {
  const won = winner.id === playerId;
  const me = scores.find(s => s.id === playerId);
  const opponent = scores.find(s => s.id !== playerId);

  return (
    <div className="screen gameover">
      <h1 className={`result-title ${won ? 'won' : 'lost'}`}>
        {won ? 'Hai vinto!' : 'Hai perso'}
      </h1>
      <div className="final-score">
        <span>{me?.score || 0}</span>
        <span className="score-separator">-</span>
        <span>{opponent?.score || 0}</span>
      </div>
      <button className="btn btn-primary" onClick={onPlayAgain}>
        Gioca ancora
      </button>
    </div>
  );
}
