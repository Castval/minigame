import React from 'react';

export default function RoundResult({ result, playerId }) {
  const won = result.winnerId === playerId;

  return (
    <div className={`round-result ${won ? 'won' : 'lost'}`}>
      <div className="result-icon">{won ? '+1' : ''}</div>
      <div className="result-text">
        {won ? 'Punto tuo!' : `Punto di ${result.winnerName}`}
      </div>
    </div>
  );
}
