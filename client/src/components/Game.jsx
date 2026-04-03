import React from 'react';
import Scoreboard from './Scoreboard';
import RoundResult from './RoundResult';
import SequenceRepeat from '../minigames/SequenceRepeat';
import WheresWaldo from '../minigames/WheresWaldo';
import ColorFlood from '../minigames/ColorFlood';
import FlashMemory from '../minigames/FlashMemory';
import SpotDifference from '../minigames/SpotDifference';
import MemoryMatch from '../minigames/MemoryMatch';
import WordScramble from '../minigames/WordScramble';
import ColorMatch from '../minigames/ColorMatch';
import TileSlide from '../minigames/TileSlide';
import TapInOrder from '../minigames/TapInOrder';

const MINIGAME_COMPONENTS = {
  'sequence-repeat': SequenceRepeat,
  'wheres-waldo': WheresWaldo,
  'color-flood': ColorFlood,
  'flash-memory': FlashMemory,
  'spot-difference': SpotDifference,
  'memory-match': MemoryMatch,
  'word-scramble': WordScramble,
  'color-match': ColorMatch,
  'tile-slide': TileSlide,
  'tap-in-order': TapInOrder
};

const MINIGAME_NAMES = {
  'sequence-repeat': 'Simon Says',
  'wheres-waldo': 'Trova l\'intruso',
  'color-flood': 'Color Flood',
  'flash-memory': 'Flash Memory',
  'spot-difference': 'Trova le Differenze',
  'memory-match': 'Memory',
  'word-scramble': 'Anagramma',
  'color-match': 'Stroop Test',
  'tile-slide': 'Tile Slide',
  'tap-in-order': 'Tap in Order'
};

export default function Game({ minigame, round, scores, playerId, roundResult, onComplete }) {
  const MinigameComponent = MINIGAME_COMPONENTS[minigame.type];

  if (!MinigameComponent) {
    return <div className="screen">Minigame sconosciuto: {minigame.type}</div>;
  }

  return (
    <div className="screen game">
      <Scoreboard scores={scores} playerId={playerId} round={round} />
      <div className="minigame-header">
        <span className="minigame-name">{MINIGAME_NAMES[minigame.type]}</span>
      </div>

      {roundResult ? (
        <RoundResult result={roundResult} playerId={playerId} />
      ) : (
        <MinigameComponent
          data={minigame.data}
          onComplete={onComplete}
        />
      )}
    </div>
  );
}
