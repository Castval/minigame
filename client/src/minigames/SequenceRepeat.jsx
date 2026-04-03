import React, { useState, useEffect, useCallback, useRef } from 'react';

const COLOR_MAP = {
  red: '#FF4444',
  blue: '#4488FF',
  green: '#44CC44',
  yellow: '#FFCC00'
};

const COLOR_ACTIVE = {
  red: '#FF8888',
  blue: '#88BBFF',
  green: '#88EE88',
  yellow: '#FFEE66'
};

export default function SequenceRepeat({ data, onComplete }) {
  const { sequence } = data;
  const [phase, setPhase] = useState('showing'); // showing, input
  const [showIndex, setShowIndex] = useState(-1);
  const [currentStep, setCurrentStep] = useState(0); // how many of the sequence shown so far
  const [inputIndex, setInputIndex] = useState(0);
  const [activeColor, setActiveColor] = useState(null);
  const [error, setError] = useState(false);
  const completedRef = useRef(false);

  // Show sequence one color at a time
  useEffect(() => {
    if (phase !== 'showing') return;

    // Show colors up to currentStep+1
    const toShow = currentStep + 1;
    let i = 0;

    const interval = setInterval(() => {
      if (i < toShow) {
        setShowIndex(i);
        setTimeout(() => setShowIndex(-1), 400);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setPhase('input');
          setInputIndex(0);
        }, 300);
      }
    }, 600);

    return () => clearInterval(interval);
  }, [phase, currentStep, sequence]);

  const handleTap = useCallback((color) => {
    if (phase !== 'input' || completedRef.current) return;

    setActiveColor(color);
    setTimeout(() => setActiveColor(null), 150);

    if (color === sequence[inputIndex]) {
      const nextInput = inputIndex + 1;
      if (nextInput > currentStep) {
        // Completed this level
        const nextStep = currentStep + 1;
        if (nextStep >= sequence.length) {
          // Completed entire sequence!
          completedRef.current = true;
          onComplete({ success: true });
        } else {
          setCurrentStep(nextStep);
          setPhase('showing');
        }
      } else {
        setInputIndex(nextInput);
      }
    } else {
      // Wrong! Flash error and restart this level
      setError(true);
      setTimeout(() => {
        setError(false);
        setPhase('showing');
        setInputIndex(0);
      }, 500);
    }
  }, [phase, inputIndex, currentStep, sequence, onComplete]);

  const progress = Math.round((currentStep / sequence.length) * 100);

  return (
    <div className="minigame sequence-repeat">
      <div className="sequence-info">
        {phase === 'showing' ? (
          <span className="phase-label">Osserva la sequenza...</span>
        ) : (
          <span className="phase-label">Ripeti! ({inputIndex + 1}/{currentStep + 1})</span>
        )}
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className={`simon-grid ${error ? 'shake' : ''}`}>
        {data.colors.map((color) => {
          const isShowing = phase === 'showing' && sequence[showIndex] === color;
          const isActive = activeColor === color;
          const lit = isShowing || isActive;

          return (
            <button
              key={color}
              className={`simon-btn ${color} ${lit ? 'lit' : ''}`}
              style={{
                backgroundColor: lit ? COLOR_ACTIVE[color] : COLOR_MAP[color],
                opacity: phase === 'showing' && !isShowing ? 0.5 : 1
              }}
              onPointerDown={() => handleTap(color)}
              disabled={phase !== 'input'}
            />
          );
        })}
      </div>
    </div>
  );
}
