const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { GameManager } = require('./gameManager');

const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

// Serve static files from client build
app.use(express.static(path.join(__dirname, '..', 'client', 'dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'client', 'dist', 'index.html'));
});

const gameManager = new GameManager();

io.on('connection', (socket) => {
  console.log(`Player connected: ${socket.id}`);

  socket.on('create-room', (playerName, callback) => {
    const room = gameManager.createRoom(socket.id, playerName);
    socket.join(room.code);
    callback({ success: true, roomCode: room.code, playerId: socket.id });
  });

  socket.on('join-room', (data, callback) => {
    const { roomCode, playerName } = data;
    const result = gameManager.joinRoom(roomCode, socket.id, playerName);

    if (!result.success) {
      callback(result);
      return;
    }

    socket.join(roomCode);
    callback({ success: true, playerId: socket.id });

    const room = gameManager.getRoom(roomCode);
    io.to(roomCode).emit('room-ready', {
      players: room.players.map(p => ({ id: p.id, name: p.name }))
    });

    // Send minigame intro, wait for a player to start
    setTimeout(() => {
      sendMinigameIntro(roomCode);
    }, 1500);
  });

  socket.on('test-minigame', (type, callback) => {
    const minigames = require('./minigames');
    const generator = minigames[type];
    if (!generator) {
      callback({ success: false, error: 'Minigame non trovato' });
      return;
    }
    callback({ success: true, data: generator.generate() });
  });

  socket.on('list-rooms', (callback) => {
    const rooms = gameManager.getOpenRooms();
    callback(rooms);
  });

  socket.on('player-ready', () => {
    const room = gameManager.getRoomByPlayer(socket.id);
    if (!room || room.state !== 'intro') return;

    room.state = 'playing';
    startNextMinigame(room.code);
  });

  socket.on('minigame-complete', (data) => {
    const room = gameManager.getRoomByPlayer(socket.id);
    if (!room || room.state !== 'playing') return;

    const result = gameManager.completeMinigame(room.code, socket.id, data);
    if (!result) return;

    io.to(room.code).emit('minigame-result', {
      winnerId: result.winnerId,
      winnerName: result.winnerName,
      scores: result.scores
    });

    if (result.gameOver) {
      io.to(room.code).emit('game-over', {
        winnerId: result.winnerId,
        winnerName: result.winnerName,
        scores: result.scores
      });
    } else {
      // Next minigame intro after a short pause
      setTimeout(() => {
        sendMinigameIntro(room.code);
      }, 2500);
    }
  });

  socket.on('disconnect', () => {
    const room = gameManager.getRoomByPlayer(socket.id);
    if (room) {
      gameManager.removePlayer(socket.id);
      io.to(room.code).emit('player-disconnected');
    }
    console.log(`Player disconnected: ${socket.id}`);
  });

  socket.on('play-again', () => {
    const room = gameManager.getRoomByPlayer(socket.id);
    if (!room) return;

    const ready = gameManager.markPlayAgain(room.code, socket.id);
    if (ready) {
      gameManager.resetRoom(room.code);
      io.to(room.code).emit('game-restart');
      setTimeout(() => {
        sendMinigameIntro(room.code);
      }, 1500);
    } else {
      io.to(room.code).emit('waiting-play-again', { playerId: socket.id });
    }
  });
});

function sendMinigameIntro(roomCode) {
  const room = gameManager.getRoom(roomCode);
  if (!room) return;

  const nextType = room.minigameSequence[room.currentRound];
  room.state = 'intro';

  io.to(roomCode).emit('minigame-intro', {
    type: nextType,
    round: room.currentRound + 1,
    scores: room.players.map(p => ({ id: p.id, name: p.name, score: p.score }))
  });
}

function startNextMinigame(roomCode) {
  const room = gameManager.getRoom(roomCode);
  if (!room) return;

  const minigame = gameManager.startNextMinigame(roomCode);
  if (!minigame) return;

  io.to(roomCode).emit('minigame-start', {
    type: minigame.type,
    data: minigame.data,
    round: room.currentRound,
    scores: room.players.map(p => ({ id: p.id, name: p.name, score: p.score }))
  });
}

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
