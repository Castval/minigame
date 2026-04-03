import React from 'react';
import Scoreboard from './Scoreboard';

const MINIGAME_INFO = {
  'sequence-repeat': {
    name: 'Simon Says',
    icon: '🎵',
    description: 'Una sequenza di colori si illumina sullo schermo. Memorizzala e ripetila nell\'ordine giusto! Ad ogni livello la sequenza si allunga di uno. Se sbagli, ripeti il livello. Chi completa tutti i 6 livelli per primo vince il punto!'
  },
  'wheres-waldo': {
    name: 'Trova l\'intruso',
    icon: '🔍',
    description: 'Sullo schermo apparira\' una griglia piena di emoji. Devi trovare e toccare l\'unico elemento diverso dagli altri! Attenzione: se tocchi quello sbagliato perdi tempo con un breve blocco.'
  },
  'color-flood': {
    name: 'Color Flood',
    icon: '🎨',
    description: 'Partendo dall\'angolo in alto a sinistra, scegli un colore per espandere la tua area. Le celle adiacenti dello stesso colore vengono assorbite. Riempi tutta la griglia il prima possibile!'
  }
};

export default function MinigameIntro({ type, round, scores, playerId, onReady }) {
  const info = MINIGAME_INFO[type] || { name: type, icon: '?', description: '' };

  return (
    <div className="screen intro-screen">
      <Scoreboard scores={scores} playerId={playerId} round={round} />

      <div className="intro-content">
        <div className="intro-icon">{info.icon}</div>
        <h2 className="intro-name">{info.name}</h2>
        <p className="intro-description">{info.description}</p>
      </div>

      <button className="btn btn-primary btn-large" onClick={onReady}>
        Sono pronto!
      </button>
    </div>
  );
}
