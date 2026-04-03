const minigames = require('./minigames');

const WIN_SCORE = 6;

class GameManager {
  constructor() {
    this.rooms = new Map();
  }

  generateCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }

  createRoom(playerId, playerName) {
    let code;
    do {
      code = this.generateCode();
    } while (this.rooms.has(code));

    const room = {
      code,
      players: [{ id: playerId, name: playerName, score: 0, playAgain: false }],
      state: 'waiting', // waiting, playing, finished
      currentRound: 0,
      minigameSequence: this.generateMinigameSequence(),
      currentMinigameWinner: null
    };

    this.rooms.set(code, room);
    return room;
  }

  generateMinigameSequence() {
    const types = Object.keys(minigames);
    // Shuffle all types
    const shuffled = [...types].sort(() => Math.random() - 0.5);
    // Take 10 unique minigames
    const sequence = shuffled.slice(0, 10);
    // Add 1 extra for possible tiebreaker (random from pool, different from last)
    const tiebreaker = shuffled.find(t => t !== sequence[sequence.length - 1]) || shuffled[0];
    sequence.push(tiebreaker);
    return sequence;
  }

  joinRoom(roomCode, playerId, playerName) {
    const room = this.rooms.get(roomCode);
    if (!room) return { success: false, error: 'Stanza non trovata' };
    if (room.players.length >= 2) return { success: false, error: 'Stanza piena' };

    room.players.push({ id: playerId, name: playerName, score: 0, playAgain: false });
    room.state = 'playing';
    return { success: true };
  }

  getRoom(roomCode) {
    return this.rooms.get(roomCode);
  }

  getOpenRooms() {
    const open = [];
    for (const room of this.rooms.values()) {
      if (room.players.length === 1 && room.state === 'waiting') {
        open.push({
          code: room.code,
          hostName: room.players[0].name
        });
      }
    }
    return open;
  }

  getRoomByPlayer(playerId) {
    for (const room of this.rooms.values()) {
      if (room.players.some(p => p.id === playerId)) return room;
    }
    return null;
  }

  startNextMinigame(roomCode) {
    const room = this.rooms.get(roomCode);
    if (!room) return null;

    room.currentRound++;
    room.currentMinigameWinner = null;

    const type = room.minigameSequence[room.currentRound - 1];
    const generator = minigames[type];
    const data = generator.generate();

    return { type, data };
  }

  completeMinigame(roomCode, playerId, data) {
    const room = this.rooms.get(roomCode);
    if (!room || room.currentMinigameWinner) return null;

    room.currentMinigameWinner = playerId;
    const winner = room.players.find(p => p.id === playerId);
    winner.score++;

    const scores = room.players.map(p => ({ id: p.id, name: p.name, score: p.score }));
    const gameOver = winner.score >= WIN_SCORE;

    if (gameOver) {
      room.state = 'finished';
    }

    return {
      winnerId: playerId,
      winnerName: winner.name,
      scores,
      gameOver
    };
  }

  markPlayAgain(roomCode, playerId) {
    const room = this.rooms.get(roomCode);
    if (!room) return false;
    const player = room.players.find(p => p.id === playerId);
    if (player) player.playAgain = true;
    return room.players.every(p => p.playAgain);
  }

  resetRoom(roomCode) {
    const room = this.rooms.get(roomCode);
    if (!room) return;
    room.players.forEach(p => { p.score = 0; p.playAgain = false; });
    room.state = 'playing';
    room.currentRound = 0;
    room.minigameSequence = this.generateMinigameSequence();
    room.currentMinigameWinner = null;
  }

  removePlayer(playerId) {
    for (const [code, room] of this.rooms) {
      const idx = room.players.findIndex(p => p.id === playerId);
      if (idx !== -1) {
        room.players.splice(idx, 1);
        if (room.players.length === 0) {
          this.rooms.delete(code);
        } else {
          room.state = 'finished';
        }
        return;
      }
    }
  }
}

module.exports = { GameManager };
