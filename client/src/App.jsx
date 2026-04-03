import React, { useState, useEffect } from 'react';
import socket from './socket';
import Lobby from './components/Lobby';
import WaitingRoom from './components/WaitingRoom';
import MinigameIntro from './components/MinigameIntro';
import Game from './components/Game';
import GameOver from './components/GameOver';
import TestMode from './components/TestMode';

export default function App() {
  const [screen, setScreen] = useState('lobby');
  const [playerId, setPlayerId] = useState(null);
  const [roomCode, setRoomCode] = useState(null);
  const [players, setPlayers] = useState([]);
  const [scores, setScores] = useState([]);
  const [currentMinigame, setCurrentMinigame] = useState(null);
  const [currentRound, setCurrentRound] = useState(0);
  const [roundResult, setRoundResult] = useState(null);
  const [winner, setWinner] = useState(null);
  const [introType, setIntroType] = useState(null);

  // Spacebar to enter test mode from lobby
  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space' && screen === 'lobby') {
        e.preventDefault();
        setScreen('test');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [screen]);

  useEffect(() => {
    socket.on('room-ready', ({ players }) => {
      setPlayers(players);
      setScreen('waiting');
    });

    socket.on('minigame-intro', ({ type, round, scores }) => {
      setIntroType(type);
      setCurrentRound(round);
      setScores(scores);
      setRoundResult(null);
      setScreen('intro');
    });

    socket.on('minigame-start', ({ type, data, round, scores }) => {
      setCurrentMinigame({ type, data });
      setCurrentRound(round);
      setScores(scores);
      setRoundResult(null);
      setScreen('game');
    });

    socket.on('minigame-result', ({ winnerId, winnerName, scores }) => {
      setScores(scores);
      setRoundResult({ winnerId, winnerName });
    });

    socket.on('game-over', ({ winnerId, winnerName, scores }) => {
      setScores(scores);
      setWinner({ id: winnerId, name: winnerName });
      setScreen('gameover');
    });

    socket.on('game-restart', () => {
      setScores([]);
      setCurrentMinigame(null);
      setCurrentRound(0);
      setRoundResult(null);
      setWinner(null);
      setScreen('waiting');
    });

    socket.on('player-disconnected', () => {
      setScreen('lobby');
      setRoomCode(null);
      setPlayers([]);
      setScores([]);
    });

    return () => {
      socket.off('room-ready');
      socket.off('minigame-intro');
      socket.off('minigame-start');
      socket.off('minigame-result');
      socket.off('game-over');
      socket.off('game-restart');
      socket.off('player-disconnected');
    };
  }, []);

  const handleCreateRoom = (name) => {
    socket.emit('create-room', name, (res) => {
      if (res.success) {
        setPlayerId(res.playerId);
        setRoomCode(res.roomCode);
        setScreen('waiting');
      }
    });
  };

  const handleJoinRoom = (name, code) => {
    socket.emit('join-room', { roomCode: code, playerName: name }, (res) => {
      if (res.success) {
        setPlayerId(res.playerId);
        setRoomCode(code);
      } else {
        alert(res.error);
      }
    });
  };

  const handlePlayerReady = () => {
    socket.emit('player-ready');
  };

  const handleMinigameComplete = (data) => {
    if (currentMinigame?._test) {
      // Test mode: just go back to test menu
      setScreen('test');
      return;
    }
    socket.emit('minigame-complete', data);
  };

  const handlePlayAgain = () => {
    socket.emit('play-again');
  };

  const handleTestStart = (type) => {
    socket.emit('test-minigame', type, (res) => {
      if (res.success) {
        setCurrentMinigame({ type, data: res.data, _test: true });
        setCurrentRound(0);
        setScores([
          { id: 'test', name: 'Test', score: 0 },
          { id: 'bot', name: 'Bot', score: 0 }
        ]);
        setPlayerId('test');
        setRoundResult(null);
        setScreen('game');
      }
    });
  };

  switch (screen) {
    case 'lobby':
      return <Lobby onCreateRoom={handleCreateRoom} onJoinRoom={handleJoinRoom} />;
    case 'test':
      return <TestMode onStart={handleTestStart} onExit={() => setScreen('lobby')} />;
    case 'waiting':
      return <WaitingRoom roomCode={roomCode} players={players} />;
    case 'intro':
      return (
        <MinigameIntro
          type={introType}
          round={currentRound}
          scores={scores}
          playerId={playerId}
          onReady={handlePlayerReady}
        />
      );
    case 'game':
      return (
        <Game
          minigame={currentMinigame}
          round={currentRound}
          scores={scores}
          playerId={playerId}
          roundResult={roundResult}
          onComplete={handleMinigameComplete}
        />
      );
    case 'gameover':
      return (
        <GameOver
          winner={winner}
          scores={scores}
          playerId={playerId}
          onPlayAgain={handlePlayAgain}
        />
      );
    default:
      return null;
  }
}
