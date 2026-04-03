import React, { useState, useEffect } from 'react';
import socket from '../socket';

export default function Lobby({ onCreateRoom, onJoinRoom }) {
  const [name, setName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [mode, setMode] = useState(null); // null, 'create', 'join'
  const [openRooms, setOpenRooms] = useState([]);

  useEffect(() => {
    refreshRooms();
    const interval = setInterval(refreshRooms, 3000);
    return () => clearInterval(interval);
  }, []);

  const refreshRooms = () => {
    socket.emit('list-rooms', (rooms) => {
      setOpenRooms(rooms);
    });
  };

  const handleCreate = () => {
    if (!name.trim()) return;
    onCreateRoom(name.trim());
  };

  const handleJoin = () => {
    if (!name.trim() || !roomCode.trim()) return;
    onJoinRoom(name.trim(), roomCode.trim().toUpperCase());
  };

  const handleJoinDirect = (code) => {
    if (!name.trim()) return;
    onJoinRoom(name.trim(), code);
  };

  return (
    <div className="screen lobby">
      <h1 className="title">Minigame Duel</h1>
      <p className="subtitle">1v1 — Primo a 6 vince!</p>

      <input
        className="input"
        type="text"
        placeholder="Il tuo nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={12}
      />

      {!mode && (
        <>
          <div className="btn-group">
            <button className="btn btn-primary" onClick={() => setMode('create')} disabled={!name.trim()}>
              Crea Stanza
            </button>
            <button className="btn btn-secondary" onClick={() => setMode('join')} disabled={!name.trim()}>
              Entra con Codice
            </button>
          </div>

          {openRooms.length > 0 && (
            <div className="open-rooms">
              <span className="open-rooms-title">Stanze disponibili</span>
              {openRooms.map((room) => (
                <button
                  key={room.code}
                  className="room-item"
                  onClick={() => handleJoinDirect(room.code)}
                  disabled={!name.trim()}
                >
                  <span className="room-host">{room.hostName}</span>
                  <span className="room-code-small">{room.code}</span>
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {mode === 'create' && (
        <div className="btn-group">
          <button className="btn btn-primary" onClick={handleCreate}>
            Crea
          </button>
          <button className="btn btn-ghost" onClick={() => setMode(null)}>Indietro</button>
        </div>
      )}

      {mode === 'join' && (
        <div className="btn-group">
          <input
            className="input input-code"
            type="text"
            placeholder="Codice stanza"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
            maxLength={4}
          />
          <button className="btn btn-primary" onClick={handleJoin} disabled={roomCode.length < 4}>
            Entra
          </button>
          <button className="btn btn-ghost" onClick={() => setMode(null)}>Indietro</button>
        </div>
      )}
    </div>
  );
}
