import React from 'react';

export default function WaitingRoom({ roomCode, players }) {
  return (
    <div className="screen waiting">
      <h2>Stanza pronta</h2>
      {roomCode && (
        <div className="room-code-display">
          <span className="label">Codice stanza:</span>
          <span className="code">{roomCode}</span>
        </div>
      )}
      {players.length < 2 ? (
        <p className="waiting-text">In attesa dell'avversario...</p>
      ) : (
        <>
          <div className="players-list">
            {players.map((p) => (
              <span key={p.id} className="player-tag">{p.name}</span>
            ))}
          </div>
          <p className="waiting-text">La partita sta per iniziare!</p>
        </>
      )}
    </div>
  );
}
