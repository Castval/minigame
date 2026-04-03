import React from 'react';
import Scoreboard from './Scoreboard';
import RoundResult from './RoundResult';
import SequenceRepeat from '../minigames/SequenceRepeat';
import WheresWaldo from '../minigames/WheresWaldo';
import ColorFlood from '../minigames/ColorFlood';

const MINIGAME_COMPONENTS = {
  'sequence-repeat': SequenceRepeat,
  'wheres-waldo': WheresWaldo,
  'color-flood': ColorFlood
};

const MINIGAME_NAMES = {
  'sequence-repeat': 'Simon Says',
  'wheres-waldo': 'Trova l\'intruso',
  'color-flood': 'Color Flood'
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
