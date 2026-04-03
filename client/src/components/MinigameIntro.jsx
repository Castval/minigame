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
  },
  'flash-memory': {
    name: 'Flash Memory',
    icon: '🧠',
    description: 'Una griglia con alcune celle evidenziate apparira\' per 3 secondi. Memorizza la posizione delle celle colorate, poi riproducile toccandole! Tocchi sbagliati ti rallentano.'
  },
  'spot-difference': {
    name: 'Trova le Differenze',
    icon: '👀',
    description: 'Due griglie di emoji quasi identiche appaiono affiancate. Trova e tocca le 4 celle che sono diverse tra le due griglie! Tocco sbagliato = breve blocco.'
  },
  'memory-match': {
    name: 'Memory',
    icon: '🃏',
    description: 'Griglia di carte coperte: toccane due per girarle. Se sono uguali restano scoperte, altrimenti si rigirano. Trova tutte le 8 coppie il prima possibile!'
  },
  'word-scramble': {
    name: 'Anagramma',
    icon: '🔤',
    description: 'Le lettere di una parola sono mescolate: tocca le lettere nell\'ordine giusto per ricomporla! 5 parole di fila. Se sbagli, le lettere si rimescolano.'
  },
  'color-match': {
    name: 'Stroop Test',
    icon: '🌈',
    description: 'Appare una parola di colore scritta con un inchiostro diverso. Devi toccare il bottone del COLORE DELL\'INCHIOSTRO, non quello che dice la parola! 10 round. Sbagliare ti rallenta.'
  },


  'tile-slide': {
    name: 'Tile Slide',
    icon: '🔢',
    description: 'I numeri sulla griglia sono fuori ordine. Tocca una tessera adiacente allo spazio vuoto per spostarla. Ordina tutti i numeri da 1 a 8!'
  },
  'tap-in-order': {
    name: 'Tap in Order',
    icon: '🔢',
    description: 'Numeri da 1 a 15 sono sparsi sullo schermo. Toccali in ordine crescente il piu\' veloce possibile! Se tocchi il numero sbagliato perdi tempo.'
  },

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
